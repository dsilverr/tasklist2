import {AlertDialog,AlertDialogAction,AlertDialogCancel,AlertDialogContent,AlertDialogFooter,AlertDialogHeader,AlertDialogTitle,AlertDialogTrigger,} from "@/components/ui/alert-dialog";
import { Button } from "./button";
import { Trash2Icon } from "lucide-react";

function DeletTask() {
  return (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            className="cursor-pointer text-xs h-7 hover:scale-102"
            variant={"outline"}
          >
            <Trash2Icon /> Limpar Tarefas Concluídas
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Tem certeza que deseja excluir ?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Sim</AlertDialogAction>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
  );
}

export { DeletTask };
