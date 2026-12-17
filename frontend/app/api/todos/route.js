import { NextResponse } from "next/server";
import { pool, ensureTodoTable } from "@/lib/db";

export async function GET() {
  try {
    await ensureTodoTable();
    const result = await pool.query("SELECT * FROM todo ORDER BY id DESC");
    return NextResponse.json(result.rows || []);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to get todos" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title } = await request.json();

    if (!title) {
      return NextResponse.json({ message: "Title is required" }, { status: 400 });
    }

    await ensureTodoTable();
    const result = await pool.query(
      "INSERT INTO todo (title) VALUES ($1) RETURNING *",
      [title]
    );
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to create todo" }, { status: 500 });
  }
}
