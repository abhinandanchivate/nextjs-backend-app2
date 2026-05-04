import { RegisterUserInput } from "@/types/auth.types";
import { prisma } from "../prisma";

export const createUser = async (
  input: RegisterUserInput & { hashedPassword: string },
) => {
  return prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash: input.hashedPassword,
      role: input.role as any,
    },
  });
};
// export : it is used to export the function so that it can be imported in other files.
// const createUser: its a function name taht will accept registeruserinput details and one extra filed called hashedpassword
// async : asynchronous  function
// input :
// &{hashedPassword: String} : it is used for extra field , intersection type in typescirpt .
// why it is called as intersection type : because it is combining two types together , one is registeruserinput and other is hashedpassword field.
