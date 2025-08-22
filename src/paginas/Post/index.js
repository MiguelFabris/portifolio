import {useParams} from 'react-router-dom';
import posts from 'json/posts.json';
import PostModelo from 'componentes/PostModelo';
import ReactMarkdown from 'react-markdown';
import './Post.css';
import NaoEncontrada from 'paginas/NaoEncontrada';
import { Routes, Route } from 'react-router-dom';
import PaginaPadrao from 'componentes/PaginaPadrao';
import styles from './Post.module.css';
import PostCard from 'componentes/PostCard';    

function Post(){
    const parametros = useParams();

    const post = posts.find((post) => {
        return post.id === Number(parametros.id);
    })

    if(!post){
        return <NaoEncontrada />;
    }

    const postRecomendado = posts.filter((post) => post.id !== Number(parametros.id))
    .sort((a, b) => b.id - a.id)
    .slice(0, 4)
    console.log(postRecomendado);

    return(
        <Routes>
            <Route path="*" element={<PaginaPadrao />} >
            <Route index element={
            <PostModelo
                fotoCapa={`/assets/posts/${post.id}/capa.png`}
                titulo={post.titulo}
            >
                <div className="post-markdown-container">
                    <ReactMarkdown>
                        {post.texto}
                    </ReactMarkdown>
                </div>

                <h2 className={styles.tituloOutrosPosts}>Outros posts que você pode gostar:</h2>
                <ul className={styles.postsRecomendados}>
                    {postRecomendado.map((post) => 
                        <li key={post.id}>
                            <PostCard post={post} />
                        </li>
                    )}
                </ul>
            </PostModelo>} />

            </Route>
        </Routes>
    )
}

export default Post;