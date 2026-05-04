/**
 *
 * {
 * data: {},
 * message: "Success",
 * status: 200
 * }
 *
 */

import { NextResponse } from "next/server";

export function successResponse<T>(data: T, message = "Success", status = 200) {
  // data: T : generics
  // message: string
  // status: number
  // NextResponse : it is a helper function provided by Nextjs to send the response to the client from the server.

  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status },
  );
}
// output : { success: true, message: "Success", data: {id:1, name: "John Doe", email: "john.doe@example.com"} }
// status: 200

export function errorResponse(
  message = "Something went wrong",
  status = 500,
  errors?: unknown,
) {
  return NextResponse.json(
    {
      success: false,
      message,
      errors,
    },
    { status },
  );
}
