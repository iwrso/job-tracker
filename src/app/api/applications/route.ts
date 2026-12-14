import { NextRequest, NextResponse } from "next/server";
import { createApplicationSchema } from "@/types/application";
import { error } from "console";
import prisma from "@/app/lib/prisma";

export async function GET(request: NextRequest) {
  return NextResponse.json({ message: "Get received" }, { status: 200 });
}

export async function POST(request: NextRequest) {
  //proper http status codes
  //try/catch error handling

  try {
    const rawbody = await request.json();
    //input validation

    const validation = createApplicationSchema.safeParse(rawbody);
    if (!validation.success) {
      console.log("### Validation issues: ", validation.error.issues);
      return NextResponse.json({
        error: "Validation failed",
        details: validation.error.flatten().fieldErrors,
      });
    }

    console.log("### validation: ", validation);

    // save to db
    await prisma.jobApplication.create({
      data: { ...validation.data },
    });
  } catch (error: unknown) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: error }, { status: 400 });
    }
    console.error("POST /api/applications error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }

  return NextResponse.json({ message: "POST received" }, { status: 200 });
}
