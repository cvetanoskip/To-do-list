import { NextResponse } from "next/server";
import { getDataSource } from "@/lib/data-source";
import { Todo } from "@/models/Todo";


export async function PATCH(req: Request, context: any) {
  const params = await context.params;
  const id = parseInt(params.id, 10);

  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const db = await getDataSource();
  const repo = db.getRepository(Todo);

  const todo = await repo.findOneBy({ id });
  if (!todo) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = await req.json();

  if (typeof body.completed === "boolean") {
    todo.completed = body.completed;
  }

  if (typeof body.text === "string" && body.text.trim() !== "") {
    todo.text = body.text.trim();
  }

  await repo.save(todo);

  return NextResponse.json(todo);
}

export async function DELETE(req:Request,context: any){
     const params = await context.params;
  const id = parseInt(params.id, 10);

  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }
   
    const db=await getDataSource();
    const repo=db.getRepository(Todo);

    await repo.delete({id:id});

    return NextResponse.json({success:true});
}