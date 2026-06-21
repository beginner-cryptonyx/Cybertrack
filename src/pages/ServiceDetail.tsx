import { useParams } from "react-router";


export default function ServiceDetail(){
    let { slug } = useParams()
    return `Service Detail for ${slug}`
}