import db from "..";
import { advocates, specialties } from "../schema";
import { advocateData } from "./advocates";

const main = async () => {
  console.log("Seed start");
  // await db.insert(advocates).values(advocateData).returning();

  for (const advocate of advocateData) {
    const {specialties: advSpecialties, phoneNumber, ...rest} = advocate

    const newAdvocate = {
      ...rest,
      phoneNumber: phoneNumber.toString()
    }

    const advocateFromDb =  (await db.insert(advocates).values(newAdvocate).returning())[0]
    for (const specialty of advSpecialties) {
      await db.insert(specialties).values({ name: specialty, advocateId: advocateFromDb.id })
    }

  }

  console.log("Seed done");
};

main();