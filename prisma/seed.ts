import { db } from "../lib/db";

async function main() {
  await db.adminUser.upsert({
    where: { email: "bcadmin@tomitech24.com" },
    create: {
      name: "BraveCat Admin",
      email: "bcadmin@tomitech24.com",
      password: "$2b$10$D1PZdBsdPdDGLs6C1alBUujl3V4I1TLKB3bNpoqqrpyq45ssbJrIO",
      role: "admin",
    },
    update: {},
  });
  // braveCat@dmin

  await db.conditionReward.upsert({
    where: { name: "default" },
    create: {
      name: "default",
      description: "Default of point",
      point: 25,
    },
    update: {},
  });

  await db.conditionReward.upsert({
    where: { name: "custom" },
    create: {
      name: "custom",
      description: "Custom of point",
      point: 0,
    },
    update: {},
  });

  await db.m_PlayerExpertise.upsert({
    where: { level: 1 },
    create: {
      level: 1,
      exp: 0,
      gold: 0,
    },
    update: {},
  });

  await db.m_PlayerExpertise.upsert({
    where: { level: 2 },
    create: {
      level: 2,
      exp: 10,
      gold: 100,
    },
    update: {},
  });

  await db.m_PlayerExpertise.upsert({
    where: { level: 3 },
    create: {
      level: 3,
      exp: 50,
      gold: 200,
    },
    update: {},
  });

  await db.m_PlayerExpertise.upsert({
    where: { level: 4 },
    create: {
      level: 4,
      exp: 100,
      gold: 300,
    },
    update: {},
  });

  await db.m_PlayerExpertise.upsert({
    where: { level: 5 },
    create: {
      level: 5,
      exp: 200,
      gold: 400,
    },
    update: {},
  });

  await db.m_PlayerExpertise.upsert({
    where: { level: 6 },
    create: {
      level: 6,
      exp: 300,
      gold: 600,
    },
    update: {},
  });

  await db.m_PlayerExpertise.upsert({
    where: { level: 7 },
    create: {
      level: 7,
      exp: 400,
      gold: 800,
    },
    update: {},
  });

  await db.m_PlayerExpertise.upsert({
    where: { level: 8 },
    create: {
      level: 8,
      exp: 600,
      gold: 1000,
    },
    update: {},
  });

  await db.m_PlayerExpertise.upsert({
    where: { level: 9 },
    create: {
      level: 9,
      exp: 800,
      gold: 1500,
    },
    update: {},
  });

  await db.m_PlayerExpertise.upsert({
    where: { level: 10 },
    create: {
      level: 10,
      exp: 1000,
      gold: 2500,
    },
    update: {},
  });

  await db.m_WeaponExpertise.upsert({
    where: { level: 2 },
    create: {
      level: 2,
      exp: 10,
      gold: 100,
    },
    update: {},
  });

  await db.m_WeaponExpertise.upsert({
    where: { level: 3 },
    create: {
      level: 3,
      exp: 50,
      gold: 200,
    },
    update: {},
  });

  await db.m_WeaponExpertise.upsert({
    where: { level: 4 },
    create: {
      level: 4,
      exp: 100,
      gold: 300,
    },
    update: {},
  });

  await db.m_WeaponExpertise.upsert({
    where: { level: 5 },
    create: {
      level: 5,
      exp: 200,
      gold: 400,
    },
    update: {},
  });

  await db.m_WeaponExpertise.upsert({
    where: { level: 6 },
    create: {
      level: 6,
      exp: 300,
      gold: 600,
    },
    update: {},
  });

  await db.m_WeaponExpertise.upsert({
    where: { level: 7 },
    create: {
      level: 7,
      exp: 400,
      gold: 800,
    },
    update: {},
  });

  await db.m_WeaponExpertise.upsert({
    where: { level: 8 },
    create: {
      level: 8,
      exp: 600,
      gold: 1000,
    },
    update: {},
  });

  await db.m_WeaponExpertise.upsert({
    where: { level: 9 },
    create: {
      level: 9,
      exp: 800,
      gold: 1500,
    },
    update: {},
  });

  await db.m_WeaponExpertise.upsert({
    where: { level: 10 },
    create: {
      level: 10,
      exp: 1000,
      gold: 2500,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w01" },
    create: {
      name: "w01",
      star: 0,
      gold: 0,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w02" },
    create: {
      name: "w02",
      star: 0,
      gold: 0,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w03" },
    create: {
      name: "w03",
      star: 5,
      gold: 0,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w04" },
    create: {
      name: "w04",
      star: 0,
      gold: 0,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w05" },
    create: {
      name: "w05",
      star: 20,
      gold: 1000,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w06" },
    create: {
      name: "w06",
      star: 0,
      gold: 300,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w07" },
    create: {
      name: "w07",
      star: 0,
      gold: 500,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w08" },
    create: {
      name: "w08",
      star: 0,
      gold: 800,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w09" },
    create: {
      name: "w09",
      star: 0,
      gold: 1000,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w10" },
    create: {
      name: "w10",
      star: 0,
      gold: 1500,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w11" },
    create: {
      name: "w11",
      star: 35,
      gold: 1500,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w12" },
    create: {
      name: "w12",
      star: 0,
      gold: 3000,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w13" },
    create: {
      name: "w13",
      star: 55,
      gold: 3000,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w14" },
    create: {
      name: "w14",
      star: 0,
      gold: 3800,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w15" },
    create: {
      name: "w15",
      star: 0,
      gold: 999999,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w16" },
    create: {
      name: "w16",
      star: 50,
      gold: 2500,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w17" },
    create: {
      name: "w17",
      star: 0,
      gold: 3300,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w18" },
    create: {
      name: "w18",
      star: 60,
      gold: 3900,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w19" },
    create: {
      name: "w19",
      star: 80,
      gold: 8000,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w20" },
    create: {
      name: "w20",
      star: 0,
      gold: 999999,
    },
    update: {},
  });

  await db.m_Weapon.upsert({
    where: { name: "w21" },
    create: {
      name: "w21",
      star: 85,
      gold: 10000,
    },
    update: {},
  });

  await db.m_Pack.upsert({
    where: { packId: "pack-w15" },
    create: {
      type: "WEAPON",
      packId: "pack-w15",
      packName: "Dual Daggers Pack",
      required: "World-1",
      gold: 0,
      price: 0.99,
    },
    update: {},
  });

  await db.m_Pack.upsert({
    where: { packId: "pack-w20" },
    create: {
      type: "WEAPON",
      packId: "pack-w20",
      packName: "Kusanagi Pack",
      required: "World-2",
      gold: 0,
      price: 1.99,
    },
    update: {},
  });

  await db.m_Pack.upsert({
    where: { packId: "pack-g1" },
    create: {
      type: "GOLD",
      packId: "pack-g1",
      packName: "GOLD 1 Pack",
      gold: 100,
      price: 9.99,
    },
    update: {},
  });

  await db.m_Pack.upsert({
    where: { packId: "pack-g2" },
    create: {
      type: "GOLD",
      packId: "pack-g2",
      packName: "GOLD 2 Pack",
      gold: 500,
      price: 3.99,
    },
    update: {},
  });

  await db.m_Pack.upsert({
    where: { packId: "pack-s1" },
    create: {
      type: "SPECIAL",
      packId: "pack-s1",
      packName: "Special Pack",
      gold: 10000,
      price: 15.99,
    },
    update: {},
  });

  await db.m_Pack.upsert({
    where: { packId: "pack-g3" },
    create: {
      type: "GOLD",
      packId: "pack-g3",
      packName: "GOLD 3 Pack",
      gold: 1200,
      price: 5.99,
    },
    update: {},
  });

  await db.m_Pack.upsert({
    where: { packId: "pack-g4" },
    create: {
      type: "GOLD",
      packId: "pack-g4",
      packName: "GOLD 4 Pack",
      gold: 3500,
      price: 15.99,
    },
    update: {},
  });

  await db.m_Pack.upsert({
    where: { packId: "pack-g5" },
    create: {
      type: "GOLD",
      packId: "pack-g5",
      packName: "GOLD 5 Pack",
      gold: 5000,
      price: 19.99,
    },
    update: {},
  });

  await db.m_Pack.upsert({
    where: { packId: "pack-g6" },
    create: {
      type: "GOLD",
      packId: "pack-g6",
      packName: "GOLD 6 Pack",
      gold: 10000,
      price: 29.99,
    },
    update: {},
  });

  await db.systemConfig.upsert({
    where: { name: "Brave Cat" },
    create: {
      version: "1.0.1",
      running: true,
    },
    update: {},
  });
}

main()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
