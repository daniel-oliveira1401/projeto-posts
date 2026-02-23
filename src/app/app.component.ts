import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface Post {
  id: string,
  titulo: string,
  conteudo: string
};

type FormPostPost = {
  idPost: FormControl<string | null>,
  titulo: FormControl<string | null>,
  conteudo : FormControl<string | null>
};

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly posts = signal<Post[]>([
    {
      id: crypto.randomUUID(),
      titulo: "Primeiro post",
      conteudo: "Conteúdo do primeiro post"
    },
    {
      id: crypto.randomUUID(),
      titulo: "Segundo post",
      conteudo: "Conteúdo do segundo post"
    }
  ]);


  readonly formNovoPost = new FormGroup<FormPostPost>({
    idPost : new FormControl(null),
    titulo: new FormControl(null, [Validators.required]),
    conteudo: new FormControl(null, [Validators.required])
  });

  salvarPost(){

    if(this.formNovoPost.valid){
      
      const idPost = this.formNovoPost.controls.idPost.value;
      const titulo = this.formNovoPost.controls.titulo.value!;
      const conteudo = this.formNovoPost.controls.conteudo.value!;

      if(idPost != undefined && idPost != null){
        
        this.posts.update(posts => {
          return posts.map(post => {
            if(post.id == idPost){
              return {
                ...post,
                titulo,
                conteudo
              }
            }
            return post;
          })
        });

      }else {
        
        const novoPost : Post = {
          id: crypto.randomUUID(),
          titulo,
          conteudo
        };

        this.posts.update(posts => [novoPost, ...posts])
      }

      this.formNovoPost.reset();
    }

  }

  iniciarEdicaoPost(post : Post){
    this.formNovoPost.controls.idPost.setValue(post.id);
    this.formNovoPost.controls.titulo.setValue(post.titulo);
    this.formNovoPost.controls.conteudo.setValue(post.conteudo);
  }

  ehEdicao(){
    return (
      this.formNovoPost.controls.idPost.value != undefined &&
      this.formNovoPost.controls.idPost.value != null
    );
  }

  excluirPost(idPost: string){

    this.posts.update(posts => posts.filter(post => post.id != idPost));

  }

}
