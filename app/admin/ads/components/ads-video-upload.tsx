"use client";

import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "@/components/ui/use-toast";
import { URL_DELETE_S3, URL_UPLOAD } from "@/constant/url";
import { request } from "@/lib/request";
import axios, { AxiosProgressEvent, CancelTokenSource } from "axios";
import Cookies from "js-cookie";
import {
  AudioWaveform,
  File,
  FileImage,
  FolderArchive,
  UploadCloud,
  Video,
  X,
} from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import ProgressBar from "./progress";

interface FileUploadProgress {
  progress: number;
  file: File;
  source: CancelTokenSource | null;
}

interface Props {
  form: any;
}

enum FileTypes {
  Image = "image",
  Pdf = "pdf",
  Audio = "audio",
  Video = "video",
  Other = "other",
}

const ImageColor = {
  bgColor: "bg-purple-600",
  fillColor: "fill-purple-600",
};

const PdfColor = {
  bgColor: "bg-blue-400",
  fillColor: "fill-blue-400",
};

const AudioColor = {
  bgColor: "bg-yellow-400",
  fillColor: "fill-yellow-400",
};

const VideoColor = {
  bgColor: "bg-green-400",
  fillColor: "fill-green-400",
};

const OtherColor = {
  bgColor: "bg-gray-400",
  fillColor: "fill-gray-400",
};

export default function AdsVideoUpload(props: Props) {
  const { form } = props;

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileToUpload, setFileToUpload] = useState<FileUploadProgress | null>(
    null,
  );
  const [fileName, setFileName] = useState<string | null>(null);

  const getFileIconAndColor = (file: File) => {
    if (file.type.includes(FileTypes.Image)) {
      return {
        icon: <FileImage size={40} className={ImageColor.fillColor} />,
        color: ImageColor.bgColor,
      };
    }

    if (file.type.includes(FileTypes.Pdf)) {
      return {
        icon: <File size={40} className={PdfColor.fillColor} />,
        color: PdfColor.bgColor,
      };
    }

    if (file.type.includes(FileTypes.Audio)) {
      return {
        icon: <AudioWaveform size={40} className={AudioColor.fillColor} />,
        color: AudioColor.bgColor,
      };
    }

    if (file.type.includes(FileTypes.Video)) {
      return {
        icon: <Video size={40} className={VideoColor.fillColor} />,
        color: VideoColor.bgColor,
      };
    }

    return {
      icon: <FolderArchive size={40} className={OtherColor.fillColor} />,
      color: OtherColor.bgColor,
    };
  };

  const onUploadProgress = (
    progressEvent: AxiosProgressEvent,
    file: File,
    cancelSource: CancelTokenSource,
  ) => {
    const progress = Math.round(
      (progressEvent.loaded / (progressEvent.total ?? 0)) * 100,
    );

    if (progress === 100) {
      setUploadedFile(file);
      setFileToUpload(null);
      return;
    }

    setFileToUpload((prevUploadProgress) => {
      if (prevUploadProgress && prevUploadProgress.file.name === file.name) {
        return {
          ...prevUploadProgress,
          progress,
          source: cancelSource,
        };
      }
      return prevUploadProgress;
    });
  };

  const uploadFileToCloud = async (
    formData: FormData,
    onUploadProgress: (progressEvent: AxiosProgressEvent) => void,
    cancelSource: CancelTokenSource,
  ) => {
    return axios.post(URL_UPLOAD, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${Cookies.get(
          process.env.NEXT_PUBLIC_NEXTAUTH_SESSION_TOKEN ?? "",
        )}`,
      },
      onUploadProgress,
      cancelToken: cancelSource.token,
    });
  };

  const removeFile = async (file: File) => {
    if (fileName) {
      await request(URL_DELETE_S3, { name: fileName });
      form.resetField("url");
      setFileName(null);
    }
    setFileToUpload(null);
    setUploadedFile(null);
  };

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setFileToUpload({
        progress: 0,
        file,
        source: null,
      });

      const fileSize = file.size / 1024 / 1024;

      if (fileSize > 30) {
        toast({
          title: "Error uploading file",
          description: "ขนาดไฟล์มากกว่า 30 MB",
          variant: "destructive",
        });
        setFileToUpload(null);
        return;
      }

      const formData = new FormData();
      formData.append("file", file);

      const cancelSource = axios.CancelToken.source();
      try {
        const res = await uploadFileToCloud(
          formData,
          (progressEvent) =>
            onUploadProgress(progressEvent, file, cancelSource),
          cancelSource,
        );
        if (res?.data?.success) {
          setFileName(res?.data?.data?.name);
          form.setValue("url", res?.data?.data?.url);
          toast({
            title: "File uploaded successfully",
          });
        } else {
          toast({
            title: "Error uploading file",
            description: res?.data?.error,
            variant: "destructive",
          });
        }
      } catch (error) {
        console.error("Error uploading file: ", error);
        toast({
          title: "Error uploading file",
          variant: "destructive",
        });
      }
    }
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    multiple: false,
    disabled: uploadedFile === null ? false : true,
  });

  return (
    <div className="h-full w-full">
      <div className="flex h-full w-full flex-col">
        <label
          {...getRootProps()}
          className={`relative flex h-full w-full flex-col items-center justify-center border-2 py-6 ${
            form.formState.errors.url ? `border-destructive` : `border-gray-300`
          } } cursor-pointer rounded-lg border-dashed bg-gray-50 hover:bg-gray-100`}
        >
          <div className="text-center">
            <div className="mx-auto max-w-min rounded-md border p-2">
              <UploadCloud size={20} />
            </div>
            <p className="mt-2 text-sm text-gray-600">
              <span className="font-semibold">Drag files</span>
            </p>
            <p className="text-xs text-gray-500">
              {" "}
              Click to upload a file &#40;file should be under 30 MB &#41;
            </p>
          </div>
        </label>
        <Input
          {...getInputProps()}
          id="dropzone-file"
          accept="image/png, image/jpeg, video/mp4, application/pdf, audio/*"
          type="file"
          className="hidden"
        />

        {fileToUpload && (
          <div>
            <ScrollArea className="h-40">
              <p className="my-2 mt-6 text-sm font-medium text-muted-foreground">
                File to upload
              </p>
              <div className="space-y-2 pr-3">
                <div
                  key={fileToUpload.file.lastModified}
                  className="group flex justify-between gap-2 overflow-hidden rounded-lg border border-slate-100 pr-2 hover:pr-0"
                >
                  <div className="flex flex-1 items-center p-2">
                    <div className="text-white">
                      {getFileIconAndColor(fileToUpload.file).icon}
                    </div>

                    <div className="ml-2 w-full space-y-1">
                      <div className="flex justify-between text-sm">
                        <p className="text-muted-foreground">
                          {fileToUpload.file.name.slice(0, 25)}
                        </p>
                        <span className="text-xs">
                          {fileToUpload.progress}%
                        </span>
                      </div>
                      <ProgressBar
                        progress={fileToUpload.progress}
                        className={getFileIconAndColor(fileToUpload.file).color}
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (fileToUpload.source)
                        fileToUpload.source.cancel("Upload cancelled");
                      removeFile(fileToUpload.file);
                    }}
                    className="hidden cursor-pointer items-center justify-center bg-red-500 px-2 text-white transition-all group-hover:flex"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            </ScrollArea>
          </div>
        )}

        {uploadedFile && (
          <div>
            <p className="my-2 mt-6 text-sm font-medium text-muted-foreground">
              Uploaded File
            </p>
            <div className="space-y-2 pr-3">
              <div
                key={uploadedFile.lastModified}
                className="group flex justify-between gap-2 overflow-hidden rounded-lg border border-slate-100 pr-2 transition-all hover:border-slate-300 hover:pr-0"
              >
                <div className="flex flex-1 items-center p-2">
                  <div className="text-white">
                    {getFileIconAndColor(uploadedFile).icon}
                  </div>
                  <div className="ml-2 w-full space-y-1">
                    <div className="flex justify-between text-sm">
                      <p className="text-muted-foreground">
                        {uploadedFile.name.slice(0, 25)}
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeFile(uploadedFile)}
                  className="hidden items-center justify-center bg-red-500 px-2 text-white transition-all group-hover:flex"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
