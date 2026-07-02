import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent , CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { PlusIcon, List, CheckCheck, ClipboardPenIcon, Trash2Icon, SquarePen, ListCheck } from "lucide-react";


export default function Home() {
  return (
  <div className="flex justify-center items-center h-screen">
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <Input placeholder="Adicionar tarefa"></Input>
          <Button className=" cursor-pointer text-xs h-7 hover:scale-102 m-1"> <PlusIcon /> Adicionar</Button>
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

          <div className="h-14 flex justify-between items-center border-t-1">
            <div className="w-1 h-full bg-green-300"> </div>
            <p className="flex-1 px-2 text-sm">Estudar</p>

            <div className="flex itens-center gap-2">
              
            <Dialog>
            <DialogTrigger asChild><SquarePen size={ 15 } className=" cursor-pointer "/></DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Editar Tarefa</DialogTitle>
              </DialogHeader>

              <div className="flex gap-2">
                <Input placeholder="Editar Tarefa"/>
                <Button className=" cursor-pointer text-xs h-7 hover:scale-102">Editar</Button>

              </div>
            </DialogContent>
          </Dialog>

              <Trash2Icon size={ 15 } className=" cursor-pointer "/>
            </div>

          </div>
        </div>  

  
        <div>
        <div className="flex justify-between mt-4">
          <div className="flex gap-2 items-center">
            <ListCheck size={18}/>
            <p className="text-xs">Tarefas Concluídas</p>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
            <Button className="cursor-pointer text-xs h-7 hover:scale-102" variant={"outline"}><Trash2Icon /> Limpar Tarefas Concluídas</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Tem certeza que deseja excluir ?</AlertDialogTitle>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction>Sim</AlertDialogAction>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          
          
        </div>
        <div className=" h-3 w- bg-gray100 mt-4 rounded-md">
            <div className=" h-full bg-blue-500 rounded-md" style={{width: "85npx shadcn@latest add dialog%"}}></div>
        </div>
      </div>

      </CardContent>
   
    </Card>
  </div>
  );
}
