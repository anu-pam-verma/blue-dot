import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function Edit({post}) {
   
      const {data,setData,put,processing,errors} = useForm(
        {
            'title' : post.title || "",
            'content' : post.content || ""
        });
        const haddlerEdit = (e) => {
             e.preventDefault();
             put(route("post.udpate",post.id),{
            //  onSuccess: () => reset(),
             })
            }


    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    POST Edit
                </h2>
            }
        >
            <Head title="Dashboard" />
            <div className="py-12">
                <div className="w-full px-4">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                               <form onSubmit={haddlerEdit} method="post" className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md space-y-4">
                                <h2 className="text-2xl font-bold text-gray-800">Edit Post</h2>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Title
                                        </label>
                                        
                                        <input
                                        type="text"
                                        value={data.title}
                                        onChange={(e) => setData("title", e.target.value)}
                                        name="title"
                                        className="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                                        placeholder="Enter post title"
                                        required
                                        />
                                    </div>

                                      <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Content
                                            </label>
                                            <textarea
                                            name="content"
                                            value={data.content}
                                              onChange={(e) => setData("content", e.target.value)}
                                            rows="4"
                                            className="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                                            placeholder="Write your content..."
                                            required
                                            />
                                        </div>

                                        <div className="text-right">
                                        <button
                                            type="submit"
                                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                                        >
                                            Update Post
                                        </button>
                                        </div>
                               </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
