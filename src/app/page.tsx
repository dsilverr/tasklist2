"use client"

import { EditDialog } from "@/components/edit-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent , CardFooter } from "@/components/ui/card";
import { DeletTask } from "@/components/ui/delet-task";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { PlusIcon, List, CheckCheck, ClipboardPenIcon, Trash2Icon, SquarePen, ListCheck } from "lucide-react";
import { getTask } from "@/actions/get-task-from-db";
import { useState, useEffect } from "react";
import { Task } from "@/generated/prisma/client";
import { NewTask } from "@/actions/add.task";
import { deleteTask } from "@/actions/delete.task";
import { toast } from "sonner";
import { updateTaskStatus } from "@/actions/toggle-done";


export default function Home() {
  const [taskList, setTasklist] = useState<Task[]>([])
  const [task, setTask] = useState<string>('')

  const handleGetTask = async() => {
    try {
      const tasks = await getTask()

      if(!tasks) return
      
      setTasklist(tasks)
      
    } catch (error) {
      throw error
    }
  }

  const handleAddTask = async() => {
      try {
        
        if(task.length === 0 || !task) return

        const myNewTask = await NewTask(task)

        if(!myNewTask) return
        setTask('')

        toast.success("Atividade criada com sucesso!")

        await handleGetTask()
      } catch (error) {
        throw error
      }
  }

  const handleDeletTask = async(id: string) => {
    try {

      if(!id) return
      const deletedTask = await deleteTask(id)
      
      if(!deletedTask) return
      await handleGetTask()

      toast.error(`Atividade deletada com sucesso`)

    } catch (error) {
      throw error
    }
  }

  const handleToggleTask = async (taskId: string) => {

    const previousTasks = [...taskList]

    try {
      setTasklist((prev) => {
        const updatedTaskList = prev.map(task => {
          if(task.id === taskId) {
            return {
              ...task, 
              done: !task.done
            }
          } else {
            return task
          }
        })

        return updatedTaskList
      })

      await updateTaskStatus(taskId)

    } catch (error) {

      setTasklist(previousTasks)
      throw error
    }
  }

  useEffect(() => {handleGetTask()}, []);
  
  return (
  <div className="flex justify-center items-center h-screen">
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <Input placeholder="Adicionar tarefa" onChange={(e) => setTask(e.target.value)} value={task}></Input>
          <Button className=" cursor-pointer text-xs h-7 hover:scale-102 m-1" onClick={handleAddTask}> <PlusIcon /> Adicionar</Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
      <Separator className="mb-3"/>
        <div className="flex justify-start gap-0.5">
          <Button className=" cursor-pointer text-xs h-7 hover:scale-102 "> <List /> Todos</Button>
          <Button className=" cursor-pointer text-xs h-7 hover:scale-102"> <ClipboardPenIcon /> Não finalizados</Button>
          <Button className=" cursor-pointer text-xs h-7 hover:scale-102"> <CheckCheck /> Concluidos</Button>
        </div>

        <div className="mt-4 border-b-1">

          {taskList.map(tarefa => (
              <div className="h-14 flex justify-between items-center border-t-1 cursor-pointer" key={tarefa.id} >
              <div className={`${tarefa.done ? 'bg-green-300' : 'bg-red-400'} w-1 h-full`}> </div>
              <p className={`flex-1 px-2 text-sm ${tarefa.done ? 'line-through' : ''}`} onClick={() => handleToggleTask(tarefa.id)}>{tarefa.task}</p>
  
              <div className="flex itens-center gap-2">
                <EditDialog />
                <Trash2Icon size={ 15 } className=" cursor-pointer " onClick={() => handleDeletTask(tarefa.id)}/>
              </div>
            </div>
          ))}

        </div>  

        <div>
        <div className="flex justify-between mt-4">
          <div className="flex gap-2 items-center">
            <ListCheck size={18}/>
            <p className="text-xs">Tarefas Concluídas</p>
          </div>

            <DeletTask />

        </div>
        <div className=" h-3 w- bg-gray100 mt-4 rounded-md">
            <div className=" h-full bg-blue-500 rounded-md" style={{width: "85%"}}></div>
        </div>
      </div>

      </CardContent>
   
    </Card>
  </div>
  );
}
