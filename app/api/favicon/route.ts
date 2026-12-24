import { NextRequest, NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  CHRISTMAS_APPLE_ICON_SRC,
  CHRISTMAS_FAVICON_SRC,
  MAIN_APPLE_ICON_SRC,
  MAIN_FAVICON_SRC,
  isChristmasBrandActive,
} from "@/app/lib/brandConfig";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const variant = request.nextUrl.searchParams.get("type");
  const isChristmas = isChristmasBrandActive();

  const relPath =
    variant === "apple"
      ? isChristmas
        ? CHRISTMAS_APPLE_ICON_SRC
        : MAIN_APPLE_ICON_SRC
      : isChristmas
      ? CHRISTMAS_FAVICON_SRC
      : MAIN_FAVICON_SRC;

  const filePath = path.join(process.cwd(), "public", relPath.replace(/^\//, ""));
  const bytes = await readFile(filePath);

  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "no-store, max-age=0, must-revalidate",
    },
  });
}
