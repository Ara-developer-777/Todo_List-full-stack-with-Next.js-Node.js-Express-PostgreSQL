import { NextResponse } from "next/server";
import { pool, ensureTodoTable } from "@/lib/db";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { completed } = await request.json();

    await ensureTodoTable();
    const result = await pool.query(
      "UPDATE todo SET completed = $1 WHERE id = $2 RETURNING *",
      [completed, id]
    );
    return NextResponse.json(result.rows[0] || null);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to update todo" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    await ensureTodoTable();
    const result = await pool.query(
      "DELETE FROM todo WHERE id = $1 RETURNING *",
      [id]
    );
    return NextResponse.json(result.rows[0] || null);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Failed to delete todo" }, { status: 500 });
  }
}
