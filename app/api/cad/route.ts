import { insertCad } from "@/app/queries/insert";
import { selectCad } from "@/app/queries/select";

export async function POST(req: Request) {
    try{
        const body = await req.json();
        const {email, senha} = body;

        if(!email || !senha){
            return new Response(JSON.stringify({message:'Email e senha são obrigatórios'}), {status:400});
        }
        const result = await insertCad({email, senha});

        return new Response(JSON.stringify({message:'Cadastro realizado com sucesso', result}), {status:201});
    } catch (error) {
        return new Response(JSON.stringify({message:'Erro ao cadastrar', error}), {status:500});
    }
    

}

export async function GET(req: Request) {
    try{
        const data = await selectCad();
        return new Response(JSON.stringify(data), {status:200});
    } catch (error) {
        return new Response(JSON.stringify({message:'Erro ao buscar cadastros', error}), {status:500});
    }
}