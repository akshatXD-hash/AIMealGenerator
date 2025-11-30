"use client"
import React from 'react'
import axios from 'axios';
import { useMutation } from '@tanstack/react-query';
import { Spinner } from '@/components/Spinner';

interface mealplanInput {
  dietType: string;
  calories: number;
  allergies: string;
  cuisine: string;
  days?: number;
}

interface DailyMealPlan{
    Breakfast:string;
    Lunch:String;
    Dinner:String;
    Snacks:String;
}

interface WeeklyMealPlan{
  [day:string]:DailyMealPlan;
}

interface MealPlanResponse{
  mealPlan?:WeeklyMealPlan;
  error?:string;
}

async function generateMealPlan(payload:mealplanInput){
  const response = await axios.post("/api/mealplan",{payload});
  return response.data;
}

const MealPlanPage = () => {

  const {mutate,isPending,data,isSuccess} = useMutation<MealPlanResponse,Error,mealplanInput>({
    mutationFn:generateMealPlan
  })

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const payload: mealplanInput = {
      dietType: formData.get("dietType")?.toString() || "",
      calories: Number(formData.get("calories")) || 2000,
      allergies: formData.get("allergies")?.toString() || "",
      cuisine: formData.get("cuisine")?.toString() || "",
      days: 7
    }

    mutate(payload);
  }

  const daysOftheWeek = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

  const getMealPlanOfTheWeek = (day:string):DailyMealPlan|undefined => {
    if(!data?.mealPlan){
      return undefined;
    }
    return data?.mealPlan[day]
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-10'>
      <div className='max-w-7xl mx-auto flex flex-col md:flex-row gap-10'>

        {/* Left Card */}
        <div className='w-full md:w-1/3 bg-white/60 backdrop-blur-xl shadow-2xl border border-white/40 rounded-2xl p-8 transition-all duration-300 hover:shadow-green-300/40'>
          <h1 className='text-2xl font-bold mb-6 tracking-wide text-center text-green-800 drop-shadow-sm'>
            AI Meal Plan Generator
          </h1>

          <form onSubmit={handleSubmit} className='space-y-5'>

            <div>
              <label htmlFor='dietType' className='block text-sm font-semibold mb-2 text-green-900'>
                Diet Type
              </label>
              <input
                type='text'
                id='dietType'
                name='dietType'
                required
                placeholder='e.g., Vegetarian, Keto...'
                className='w-full p-3 bg-white/70 border border-gray-200 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-green-400 transition'
              />
            </div>

            <div>
              <label htmlFor='calories' className='block text-sm font-semibold mb-2 text-green-900'>
                Daily Calorie Goal
              </label>
              <input
                type='number'
                min={500}
                max={20000}
                id='calories'
                name='calories'
                required
                placeholder='e.g., 2000'
                className='w-full p-3 bg-white/70 border border-gray-200 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-green-400 transition'
              />
            </div>

            <div>
              <label htmlFor='allergies' className='block text-sm font-semibold mb-2 text-green-900'>
                Allergies or Restrictions
              </label>
              <input
                type='text'
                id='allergies'
                name='allergies'
                required
                placeholder='e.g., Nuts, Dairy...'
                className='w-full p-3 bg-white/70 border border-gray-200 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-green-400 transition'
              />
            </div>

            <div>
              <label htmlFor='cuisine' className='block text-sm font-semibold mb-2 text-green-900'>
                Preferred Cuisine
              </label>
              <input
                type='text'
                id='cuisine'
                name='cuisine'
                required
                placeholder='e.g., Italian, Chinese...'
                className='w-full p-3 bg-white/70 border border-gray-200 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-green-400 transition'
              />
            </div>

            <div className='flex items-center pt-2'>
              <input
                type='checkbox'
                id='includeSnacks'
                name='includeSnacks'
                className='h-5 w-5 accent-green-600 rounded-md border-gray-300'
              />
              <label htmlFor='includeSnacks' className='ml-3 text-sm font-medium text-green-900'>
                Include Snacks
              </label>
            </div>

            <div className='pt-4'>
              <button
                type='submit'
                disabled = {isPending}
                className='w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-green-300 transition-all'
              >
                {isPending? "Generating..." : "Generate Meal Plan"}
              </button>
            </div>

          </form>
        </div>

        {/* Right Side */}
        <div className='w-full md:w-2/3 p-4'>
          <h2 className='text-3xl font-bold text-green-900 drop-shadow-sm'>
            Weekly Meal Plan
          </h2>

          <div className='mt-6 p-8 bg-white/70 backdrop-blur-xl border border-green-100 rounded-2xl shadow-xl min-h-[50vh] transition-all hover:shadow-green-300/30'>
           
            {data?.mealPlan && isSuccess ? (
              <div className='space-y-8'>
                {daysOftheWeek.map((day, key) => {
                  const mealplan = getMealPlanOfTheWeek(day);

                  return (
                    <div key={key} className='p-4 bg-white/60 rounded-xl shadow-sm border border-gray-100'>
                      <h3 className='text-xl font-semibold text-green-700 mb-2'>{day}</h3>
                      
                      {mealplan ? (
                        <div className='space-y-1 text-gray-700'>
                          <div><strong>Breakfast:</strong> {mealplan.Breakfast}</div>
                          <div><strong>Lunch:</strong> {mealplan.Lunch}</div>
                          <div><strong>Snacks:</strong> {mealplan.Snacks}</div>
                          <div><strong>Dinner:</strong> {mealplan.Dinner}</div>
                        </div>
                      ) : (
                        <p className='text-gray-500 italic'>No Meal Plan Available</p>
                      )}
                    </div>
                  )
                })}
              </div>
            ) : isPending ? (
              <Spinner/>
            ) : (
              <h2 className='text-gray-500 text-center text-lg'>Your weekly plan will appear here...</h2>
            )}

          </div>
        </div>

      </div>
    </div>
  )
}

export default MealPlanPage;
