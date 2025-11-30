import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { json } from "stream/consumers";

const openAI = new OpenAI({
    apiKey:process.env.OPENROUTER_API_KEY,
    baseURL:"https://openrouter.ai/api/v1"
})

export async function POST(req:NextRequest){
    console.log("🔥 API Route Hit!");

    try{
        const {dietType,calories,allergies,cuisine,days} = await req.json();

        const prompt = `-
You are a professional nutritionist. Create a ${days}-day meal plan for an individual following a ${dietType} diet aiming for ${calories} calories per day.

Allergies or restrictions: ${allergies || "none"}
Preferred cuisine: ${cuisine || "no preference"}
if dietType == vegetarian or vegan strcitly dont incude meat at all neither eggs
do not include food that cause this  ${allergies} 
For each day, provide:
- Breakfast
- Lunch
- Dinner
- Snacks

Use simple ingredients and provide brief instructions. Include approximate calorie counts for each meal.
and no mattter the cuisine type let the diet be close home(India)

Structure the response as a JSON object where each day is a key, and each meal (breakfast, lunch, dinner, snacks) is a sub-key. Example:

{
  "Monday": {
    "Breakfast": "Oatmeal with fruits - 350 calories",
    "Lunch": "Grilled chicken salad- 500 calories",
    "Dinner": "Steamed vegetables with quinoa - 600 calories",
    "Snacks": "Greek yogurt- 150 calories"
  },
  "Tuesday": {
    "Breakfast": "Smoothie bowl - 300 calories",
    "Lunch": "Turkey sandwich - 450 calories",
    "Dinner": "Baked salmon with asparagus - 700 calories",
    "Snacks": "Almonds - 200 calories"
  }
  // ...and so on for each day
}

Return just the JSON with no extra commentaries and no backticks.
`;

const response = await openAI.chat.completions.create({
    model:"meta-llama/llama-3.2-3b-instruct:free",
    messages:[
        {
            role:"user",
            content:prompt 
        },
    ],
    temperature:0.7,
    max_tokens:1500
});

  const aiContent = response.choices[0].message.content!.trim();
  console.log("AI Content:", aiContent);


  let parsedMealPlan : {[day:string]:DailyMealPlan}

  try{
    parsedMealPlan = JSON.parse(aiContent)

  }catch(parseError){
    console.error("Error Parsing AI response: ",parseError);
    return NextResponse.json({error:"Error Parsing your content"},{status:500})    


  }

  if(typeof parsedMealPlan !== "object" || parsedMealPlan == null){
     return NextResponse.json({
        error:"Internal Error",
    },{status:500});

  }

  return NextResponse.json({mealPlan:parsedMealPlan})


    }catch(error:any){
      console.error("there was an error",error)
    return NextResponse.json({
       
        error:"Internal Error",
    },{status:500});
    }

    
}

interface DailyMealPlan{
    Breakfast:string;
    Lunch:String;
    Dinner:String;
    Snacks:String;
}


export async function GET() {
    return NextResponse.json({ message: "Mealplan API is working!", timestamp: new Date().toISOString() });
}

