'use client'
import React, { useState, useActionState } from 'react'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea';
import MDEditor from '@uiw/react-md-editor';
import { Send } from 'lucide-react';
import { formSchema } from '@/lib/validation';
import {z} from 'zod'
import { useToast } from '@/hooks/use-toast';
import { createPitch } from '@/lib/actions';
import { useRouter } from 'next/navigation';

const StartupForm = () => {
  const [errors,setErrors] = useState({});
  const [pitch,setPitch] = useState('')
  const {toast }= useToast()
  const router = useRouter()
   
  const handleSubmit = async (prevState,formData) => {
    try{
        const formValues = {
          title: formData.get("title"),
          description: formData.get("description"),
          category: formData.get("category"),
          link: formData.get("link"),
          pitch
        }

        await formSchema.parseAsync(formValues)

        const result = await createPitch(prevState,formData,pitch);
        if(result.status == "SUCCESS"){
          toast({
           title: "Success",
          description: "Your startup pitch has been created successfully",
          })
          router.push(`/startup/${result._id}`)
        }
        console.log(formValues)
    }
    catch (error) {
  if (error instanceof z.ZodError) {
   
    const fieldErrors = {};
    for (const issue of error.issues) {
      const field = issue.path[0]; 
      if (typeof field === "string") {
        fieldErrors[field] = issue.message;
      }
    }

    setErrors(fieldErrors);
    toast({
      title: "Error",
      description: "please check your input and try again",
       variant: "destructive"
    })
    return {...prevState, errors: fieldErrors, status: "ERROR" };
  } else {
    setErrors({ form: "Something went wrong." });
    toast({
      title: "Error",
      description: "Something went wrong",
      variant:"destructive"
    })
    return {...prevState, errors: { form: "Something went wrong." }, status: "ERROR" };
  }
}
}
  const [state,formAction,isPending] = useActionState(handleSubmit,
   {errors:"",status:"INITIAL"})
  return (
    <form action={formAction} className='startup-form'>
        <div>
          <label htmlFor='title' className='startup-form_label'>Title</label>
          <Input 
          id='title' 
          name='title'
          className='startup-form_input' 
          placeholder='Startup title' 
          required/>
          {errors.title && <p className='startup-form_error'>{errors.title}</p>}
        </div>
        <div>
          <label htmlFor='description' className='startup-form_label'>Description</label>
          <Textarea
          id='description' 
          name='description'
          className='startup-form_textarea' 
          placeholder='Startup description' 
          required/>
          {errors.description && <p className='startup-form_error'>{errors.description}</p>}
        </div>
        <div>
          <label htmlFor='category' className='startup-form_label'>category</label>
          <Input 
          id='category' 
          name='category'
          className='startup-form_input' 
          placeholder='Startup category like (e.g.,Health,Education,Tech...)' 
          required/>
          {errors.category && <p className='startup-form_error'>{errors.category}</p>}
        </div>
        <div>
          <label htmlFor='link' className='startup-form_label'>image link</label>
          <Input 
          id='link' 
          name='link'
          className='startup-form_input' 
          placeholder='Paste a link here for your demo' 
          required/>
          {errors.link && <p className='startup-form_error'>{errors.link}</p>}
        </div>
        <div data-color-mode='light'>
          <label htmlFor='pitch' className='startup-form_label'>pitch</label>
         <MDEditor
           id='pitch'
           value={pitch}
           onChange={(value) => (setPitch(value))}
           preview='edit'
           height={300}
           style={{borderRadius:20,overflow:"hidden"}}
           textareaProps={{
            placeholder:"Briefly describe your idea and what problem it solves"
           }}
           previewOptions={{
            disallowedElements:['style']
           }}
         />
          {errors.pitch && <p className='startup-form_error'>{errors.pitch}</p>}
        </div>
        <button className='startup-form_btn text-white' type='submit' disabled={isPending}>
          {isPending? 'Submitting...':'Submit Your Pitch'
           }
            <Send className='size-6 ml-2'/>
        </button>
    </form>
  )
}

export default StartupForm
