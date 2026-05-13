import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../model/post';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarService } from '../services/snackBar.srvices';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  PostArr : Array<Ipost> = [
      {
    "userId": 1,
    "id": '1',
    "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
  },
  {
    "userId": 1,
    "id": '2',
    "title": "qui est esse",
    "body": "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
  },
  {
    "userId": 1,
    "id": '3',
    "title": "ea molestias quasi exercitationem repellat qui ipsa sit aut",
    "body": "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
  },
  {
    "userId": 1,
    "id": '4',
    "title": "eum et est occaecati",
    "body": "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit"
  },
   {
    "userId": 1,
    "id": '5',
    "title": "nesciunt quas odio",
    "body": "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque"
  },
  {
    "userId": 1,
    "id": '6',
    "title": "dolorem eum magni eos aperiam quia",
    "body": "ut aspernatur corporis harum nihil quis provident sequi\nmollitia nobis aliquid molestiae\nperspiciatis et ea nemo ab reprehenderit accusantium quas\nvoluptate dolores velit et doloremque molestiae"
  }
  ]

  EditPostObj !: Ipost

  constructor(
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  }

  getNewPost(post : Ipost){
    this.PostArr.push(post)
    this._snackBar.openSnackBar(`The new Post id ${post.id} is Addedd successfully !!!`)
  }

  getRemoveId(RemoveId : string){
    let GET_INDEX = this.PostArr.findIndex(p => p.id === RemoveId)
    let RemovePost = this.PostArr.splice(GET_INDEX,1)
    this._snackBar.openSnackBar(`The Post Id ${RemovePost[0].id} is Removed Successfully !!!`)
  }

  getEditPost(EditPost : Ipost){
      console.log(EditPost)
      this.EditPostObj = EditPost
  }

  getUpdatePost(UpdatePost : Ipost){
      let GET_INDEX = this.PostArr.findIndex(p => p.id === UpdatePost.id)
      this.PostArr[GET_INDEX] = UpdatePost
      this._snackBar.openSnackBar(`The Post Id ${UpdatePost.id} is Updated successfully !!!`)
  }
}
