import "reflect-metadata"
import { DataSource } from "typeorm"
import { Todo } from "@/models/Todo"
import path from "path";

const dbPath = process.env.SQLITE_PATH || path.join(process.cwd(), "data", "todos.sqlite");
let dataSource: DataSource | null = null;

export const getDataSource=async()=>{
    if(dataSource&&dataSource.isInitialized) return dataSource;

    dataSource=new DataSource({
        type:"sqlite",
        database:dbPath,
        synchronize:true,
        entities:[Todo],
    })

    await dataSource.initialize();
    return dataSource;

}