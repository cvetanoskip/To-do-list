import "reflect-metadata"
import { DataSource } from "typeorm"
import { Todo } from "@/models/Todo"

let dataSource: DataSource;

export const getDataSource=async()=>{
    if(dataSource&&dataSource.isInitialized) return dataSource;

    dataSource=new DataSource({
        type:"sqlite",
        database:"todos.sqlite",
        synchronize:true,
        entities:[Todo],
    })

    await dataSource.initialize();
    return dataSource;

}