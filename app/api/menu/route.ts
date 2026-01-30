import {prisma} from "@/lib/prisma";

export  async function GET() {
    try{
        const menu = await prisma.menuItem.findMany();
        return new Response(JSON.stringify(menu), {status:200});
    }catch(err){
        console.error(err);
        return new Response(JSON.stringify({ message: "Failed to fetch menu" }), { status: 500 });

    }
}