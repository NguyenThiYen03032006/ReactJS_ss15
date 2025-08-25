import { Component } from 'react'
import Bai6_child from './Bai6_child'

interface Post{
  id:number
  title: string
  content: string
  author: string
}
interface State{
  listPost:Post[]
}
export default class Bai6_parent extends Component<object,State> {
  constructor(props:object){
    super(props)
    this.state={
      listPost:[
        {
          id:1,
          title:"tai sao lai nen hoc ReactJS",
          content:'Hoc ReactJs de di lam',
          author:'David'
        },
        {
          id:2,
          title:"Props trong ReactJS",
          content:'Props giup truyen du lieu tu component con xuong component cha',
          author:'Linda'
        },
        {
          id:3,
          title:"State trong ReactJS",
          content:'State giup luu tru trang thai du lieu ben trong mot component',
          author:'David'
        },
      ]
    }
  }
  render() {
    return (
      <div>
        {this.state.listPost.map((post)=>{
          return(
            <Bai6_child 
              id={post.id}
              title={post.title}
              content={post.content}
              author={post.author}
              />
          )
        } )}
      </div>
    )
  }
}
