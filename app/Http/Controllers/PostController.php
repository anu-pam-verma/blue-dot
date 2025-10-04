<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Post;
class PostController extends Controller
{
    public function index(){
        
        $post = Post::all();
        return Inertia::render('Posts/List',['post'=>$post]);
    }

    public function create(){
        return Inertia::render("Posts/Create");
    }

    public function store(Request $request){
         $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);
        
        Post::create([
            'title' => $request->title,
            'content' => $request->content,
            'user_id' => auth()->id()
        ]);
        return redirect()->route('post.index');
    }

    public function edit(Request $request){
            $post = Post::find($request->id);
          return Inertia::render('Posts/Edit', compact('post'));
    }
   public function update(Request $request)
   {
         $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);
        Post::where('id', $request->id)->update([
            'title'   => $request->title,
            'content' => $request->content,
        ]);
        return redirect()->route('post.index');
   }

   public function delete(Request $request){
          $post = Post::findOrfail($request->id)->delete();
          return redirect()->route('post.index');
    }
}
