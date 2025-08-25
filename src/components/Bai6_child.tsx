import { Component } from "react";

interface Props {
  id: number;
  title: string;
  content: string;
  author: string;
}
export default class Bai6_child extends Component<Props> {
  render() {
    return   <div style={{paddingLeft:50}}>
        <p>Id: {this.props.id}</p>
        <p>Title: {this.props.title}</p>
        <p>Content: {this.props.content}</p>
        <p>Author: {this.props.author}</p>
        <hr />
      </div>;
  }
}
