import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head , Link } from "@inertiajs/react";
import Button from 'react-bootstrap/Button';
import {Inertia} from "@inertiajs/inertia"
export default function List({post}) {
    
    const handleDelete = (id) => {
          if(confirm("Are you sure you want to delete this post ?"))
          {
            Inertia.delete(`/delete/${id}`);
          }
    }

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    POST LIST
                </h2>
            }
            createButton={
                    <Link href="/create" className="px-4 py-2 bg-blue-600 text-white rounded">
                        Create New Post
                    </Link>
                }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="w-full px-4">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <table className="w-full border border-gray-300">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="border p-2">Id</th>
                                        <th className="border p-2">Title</th>
                                        <th className="border p-2">Content</th>
                                        <th className="border p-2" colSpan={2}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                 {post.map((item)=>(
                                    <tr key={item.id}>
                                        <td className="border p-2">{item.id}</td>
                                        <td className="border p-2">{item.title}</td>
                                        <td className="border p-2">
                                             {item.content}
                                        </td>
                                        <td className="border p-2"><a href={`/posts/${item.id}/edit`}>Edit Me</a></td>
                                        <td className="border p-2" onClick={()=>handleDelete(item.id)}><Button variant="primary">Delete</Button></td>

                                    </tr>
                                 ))}     
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
