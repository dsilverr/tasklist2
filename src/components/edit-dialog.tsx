import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SquarePen } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

function EditDialog(){
    return(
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
    )
}

export { EditDialog }