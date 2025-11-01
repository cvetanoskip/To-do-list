import { NextResponse } from "next/server";
import { getDataSource } from "@/lib/data-source";
import { Todo } from "@/models/Todo";

export async function GET() {
    const db=await getDataSource();
    const repo=db.getRepository(Todo);
    const todos=await repo.find();
    return NextResponse.json(todos);
    
}

export async function POST(req:Request) {
    const body=await req.json();
    const db=await getDataSource();
    const repo=db.getRepository(Todo);

    const todo=repo.create({text:body.text});
    await repo.save(todo);

    return NextResponse.json(todo);
    
}