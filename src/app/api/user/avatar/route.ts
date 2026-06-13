import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { auth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

  const formData = await req.formData();
  const file = formData.get("file") as File;
  if (!file) return NextResponse.json({ error: "Aucun fichier." }, { status: 400 });

  const ext = file.name.split(".").pop()?.toLowerCase();
  const allowed = ["jpg", "jpeg", "png", "webp"];
  if (!ext || !allowed.includes(ext)) {
    return NextResponse.json({ error: "Format non supporté." }, { status: 400 });
  }

  const uploadDir = path.join(process.cwd(), "public", "avatars");
  await mkdir(uploadDir, { recursive: true });

  const filename = `${session.user.id}.${ext}`;
  const filepath = path.join(uploadDir, filename);
  await writeFile(filepath, Buffer.from(await file.arrayBuffer()));

  const url = `/avatars/${filename}?t=${Date.now()}`;
  return NextResponse.json({ url });
}
