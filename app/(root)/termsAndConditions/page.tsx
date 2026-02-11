import Image from "next/image";
import Link from "next/link";

export default function FAQPage() {
  return (
    <div className="h-full min-h-screen bg-[#A5CF5A]">
      <div
        className="flex h-[200px] flex-row items-center justify-center bg-auto bg-center bg-repeat-x"
        style={{ backgroundImage: `url('/faq/bg_header.webp')` }}
      >
        <Link href="/home">
          <Image src="/logo.webp" width={280} height={146} alt="logo" />
        </Link>
      </div>

      <div className="container flex flex-col gap-4 text-start">
        <br />
        <h1 className="text-center text-4xl font-bold">Privacy Policy</h1>
        <p>
          This privacy policy is applicable to the Brave Cat app (hereinafter
          referred to as "Application") for mobile devices, which was developed
          by Tomitech24 Co., Ltd. (hereinafter referred to as "Service
          Provider") as a a Free service. This service is provided "AS IS".
        </p>
        <br />

        <h2 className="text-2xl font-bold">
          What information does the Application obtain and how is it used?
        </h2>
        <h2 className="text-2xl font-bold">User Provided Information</h2>
        <p>
          The Application acquires the information you supply when you download
          and register the Application. Registration with the Service Provider
          is not mandatory. However, bear in mind that you might not be able to
          utilize some of the features offered by the Application unless you
          register with them.
        </p>
        <p>
          The Service Provider may also use the information you provided them to
          contact you from time to time to provide you with important
          information, required notices and marketing promotions.
        </p>
        <br />

        <h2 className="text-2xl font-bold">
          Automatically Collected Information
        </h2>
        <p>
          In addition, the Application may collect certain information
          automatically, including, but not limited to, the type of mobile
          device you use, your mobile devices unique device ID, the IP address
          of your mobile device, your mobile operating system, the type of
          mobile Internet browsers you use, and information about the way you
          use the Application.
        </p>
        <br />

        <h2 className="text-2xl font-bold">
          Does the Application collect precise real time location information of
          the device?
        </h2>
        <p>
          This Application does not gather precise information about the
          location of your mobile device.
        </p>
        <br />

        <h2 className="text-2xl font-bold">
          Do third parties see and/or have access to information obtained by the
          Application?
        </h2>
        <p>
          Only aggregated, anonymized data is periodically transmitted to
          external services to aid the Service Provider in improving the
          Application and their service. The Service Provider may share your
          information with third parties in the ways that are described in this
          privacy statement.
        </p>
        <p>
          Please note that the Application utilizes third-party services that
          have their own Privacy Policy about handling data. Below are the links
          to the Privacy Policy of the third-party service providers used by the
          Application:
        </p>
        <ul className="ml-6">
          <li>
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              className="text-blue-500 underline"
            >
              Google Play Services
            </a>
          </li>
          <li>
            <a
              href="https://unity.com/legal/privacy-policy"
              target="_blank"
              className="text-blue-500 underline"
            >
              Unity{" "}
            </a>
          </li>
        </ul>
        <p>
          The Service Provider may disclose User Provided and Automatically
          Collected Information:
        </p>
        <ul className="ml-6">
          <li>
            as required by law, such as to comply with a subpoena, or similar
            legal process;
          </li>
          <li>
            when they believe in good faith that disclosure is necessary to
            protect their rights, protect your safety or the safety of others,
            investigate fraud, or respond to a government request;
          </li>
          <li>
            with their trusted services providers who work on their behalf, do
            not have an independent use of the information we disclose to them,
            and have agreed to adhere to the rules set forth in this privacy
            statement.
          </li>
        </ul>
        <br />

        <h2 className="text-2xl font-bold">What are my opt-out rights?</h2>
        <p>
          You can halt all collection of information by the Application easily
          by uninstalling the Application. You may use the standard uninstall
          processes as may be available as part of your mobile device or via the
          mobile application marketplace or network.
        </p>
        <br />

        <h2 className="text-2xl font-bold">
          Data Retention Policy, Managing Your Information
        </h2>
        <p>
          The Service Provider will retain User Provided data for as long as you
          use the Application and for a reasonable time thereafter. The Service
          Provider will retain Automatically Collected information for up to 24
          months and thereafter may store it in aggregate. If you'd like the
          Service Provider to delete User Provided Data that you have provided
          via the Application, please contact them at
          innovationbuilder@tomitech24.com and we will respond in a reasonable
          time. Please note that some or all of the User Provided Data may be
          required in order for the Application to function properly.
        </p>
        <br />

        <h2 className="text-2xl font-bold">Children </h2>
        <p>
          The Service Provider does not use the Application to knowingly solicit
          data from or market to children under the age of 13.
        </p>
        <p>
          The Application does not address anyone under the age of 13. The
          Service Provider does not knowingly collect personally identifiable
          information from children under 13 years of age. In the case the
          Service Provider discover that a child under 13 has provided personal
          information, the Service Provider will immediately delete this from
          their servers. If you are a parent or guardian and you are aware that
          your child has provided us with personal information, please contact
          the Service Provider (innovationbuilder@tomitech24.com) so that they
          will be able to take the necessary actions.
        </p>
        <br />

        <h2 className="text-2xl font-bold">Security </h2>
        <p>
          The Service Provider are concerned about safeguarding the
          confidentiality of your information. The Service Provider provide
          physical, electronic, and procedural safeguards to protect information
          we process and maintain. For example, we limit access to this
          information to authorized employees and contractors who need to know
          that information in order to operate, develop or improve their
          Application. Please be aware that, although we endeavor provide
          reasonable security for information we process and maintain, no
          security system can prevent all potential security breaches.
        </p>
        <br />

        <h2 className="text-2xl font-bold">Changes </h2>
        <p>
          This Privacy Policy may be updated from time to time for any reason.
          The Service Provider will notify you of any changes to the Privacy
          Policy by updating this page with the new Privacy Policy. You are
          advised to consult this Privacy Policy regularly for any changes, as
          continued use is deemed approval of all changes.
        </p>
        <p>This privacy policy is effective as of 2024-07-25</p>
        <br />

        <h2 className="text-2xl font-bold">Your Consent</h2>
        <p>
          By using the Application, you are giving your consent to the Service
          Provider processing of your information as set forth in this Privacy
          Policy now and as amended by us. "Processing,” means using cookies on
          a computer/hand held device or using or touching information in any
          way, including, but not limited to, collecting, storing, deleting,
          using, combining and disclosing information.
        </p>
        <br />

        <h2 className="text-2xl font-bold">Contact us</h2>
        <p>
          If you have any questions regarding privacy while using the
          Application, or have questions about the practices, please contact the
          Service Provider via email at{" "}
          <a
            href="mailto:tomitech24.official@tomitech24.com"
            className="hover:underline"
          >
            tomitech24.official@tomitech24.com
          </a>
          .
        </p>
        <br />
      </div>
      <br />
      <br />
    </div>
  );
}
