import { NextResponse } from "next/server";
import {user} from "@/utils/db"

export async function GET(request, { params }) {
    const { id } = await params;
    console.log(id);

    const userData = user.filter((item) => item.id == id);
    return NextResponse.json(userData.length==0?{result:"No data found",success:false}:{result:userData,success:true},
         { status: 200 });
}

