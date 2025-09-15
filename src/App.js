import { auth, db } from "./firebaseConnection";
import "./app.css"
import { useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, onSnapshot, setDoc, updateDoc } from "firebase/firestore";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword,signOut } from "firebase/auth";
function App() {


  const [titulo, setTitulo] = useState("")
  const [autor, setAutor] = useState("")
  const [posts, setPosts] = useState([])
  const [idpost, setIdpost] = useState("")


  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const[user, setUser] = useState(false)
  const[userDetail, setUserDetail] = useState({})

  useEffect(() => {
    async function loadPost() {
      const unsub = onSnapshot(collection(db, "posts"), (snapshot) => {
        let listaPost = []

        snapshot.forEach((doc) => {
          listaPost.push({
            id: doc.id,
            titulo: doc.data().titulo,
            autor: doc.data().autor
          })
        })

        setPosts(listaPost)
      })
    }
    loadPost()
  }, [])

  useEffect(()=>{
    async function checklogin() {
      onAuthStateChanged(auth,(user)=>{
        if (user){
          console.log(user)
          setUser(true)
          setUserDetail({
            uid:user.uid,
            email:user.email
          })
        }else{
          setUser(false)
          setUserDetail({})
        }
      })
    }
          checklogin()
  },[])

  async function handleAdd() {

    // #usando setDoc
    // await setDoc(doc(db,"posts","post12345"),{
    //   titulo: titulo,
    //   autor: autor,
    // })
    // .then(()=>{
    //   console.log("dados registrados com sucesso")
    // })
    // .catch((error)=>{
    //   console.log(error)
    // })

    await addDoc(collection(db, "posts"), {
      titulo: titulo,
      autor: autor,
    })
      .then(() => {
        console.log("dados registrados com sucesso")
        setAutor("")
        setTitulo("")
      })
      .catch((error) => {
        console.log(error)
      })
  }

  async function BuscarPost() {

    // const postRef = doc(db,"posts","post 1")
    // await getDoc(postRef)
    // .then((snapshot)=>{
    //   setAutor(snapshot.data().autor)
    //   setTitulo(snapshot.data().titulo)
    // })
    // .catch((error)=>{
    //   console.log(error)
    // })

    const postRef = collection(db, "posts")
    await getDocs(postRef)
      .then((snapshot) => {
        let lista = []

        snapshot.forEach((doc) => {
          lista.push({
            id: doc.id,
            titulo: doc.data().titulo,
            autor: doc.data().autor
          })
        })

        setPosts(lista)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  async function editarpost() {
    const docRef = doc(db, "posts", idpost)
    await updateDoc(docRef, {
      titulo: titulo,
      autor: autor
    })

      .then(() => {
        console.log("post atualizado com sucesso")
        setAutor("")
        setTitulo("")
        setIdpost("")
      })
      .catch((error) => {
        console.log(error)
      })
  }

  async function excluirPost(id) {
    const docRef = doc(db, "posts", id)
    await deleteDoc(docRef)
      .then(() => {
        alert("post deletado com sucesso")
      })
      .catch((error) => {
        console.log(error)
      })

  }

  async function novoUsuario() {
    await createUserWithEmailAndPassword(auth,email,senha)
    .then((value)=>{
      console.log("cadastrado com sucesso")
      console.log(value)
      setEmail("")
      setSenha("")
    })
    .catch((error)=>{
      if (error.code === "auth/weak-password") {
      alert("Senha muito fraca (mínimo 6 caracteres)");
    } else if (error.code === "auth/email-already-in-use") {
      alert("E-mail já está em uso");
    } else if (error.code === "auth/invalid-email") {
      alert("E-mail inválido");
    } else {
      alert("Erro ao cadastrar: " + error.message);
    }
    })
  }

  async function logarUsuario(){
    await signInWithEmailAndPassword(auth,email,senha)
    .then((value)=>{
      console.log("email logado com sucesso!")
      console.log(value.user)

      setUserDetail({
        uid: value.user.uid,
        email: value.user.email
      })
      setUser(true)

      setEmail('')
      setSenha('')
    })
    .catch((error)=>{
      console.log("algo deu errado")
    })
  }

  async function deslogarUsuario(){
    await signOut(auth)
    setUser(false)
    setUserDetail({})
  }
  

  return (


    <div>
      {
        user && (
          <div>
            <strong>Sejá bem vindo, você está logado </strong><br/>
            <span>ID: {userDetail.uid} - Email:{userDetail.email}</span><br/>
            <button onClick={deslogarUsuario}>Sair da conta</button>
            <br/>
            <br/>
          </div>
        )
      }

      <div className="container">
        <h2>Usuários</h2>
        <label>email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="digite seu email"
        />

        <label>senha</label>
        <input
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="digite sua senha"
        />
        <button onClick={novoUsuario}>criar novo usuário</button>
        <button onClick={logarUsuario}>Fazer Login</button>
        <br /><br />
      </div>
      <div className="container">
        <label>ID do post</label>
        <input
          type="text"
          placeholder="Digite o ID do post"
          value={idpost}
          onChange={(e) => setIdpost(e.target.value)}
        />
        <br></br>

        <label>Titulo: </label>
        <textarea
          placeholder="digite o titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <label>Autor: </label>
        <input
          type="text"
          placeholder="Autor do post"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
        />

        <button onClick={handleAdd}>Cadastrar</button>
        <button onClick={BuscarPost}>Buscar posts</button>
        <button onClick={editarpost}>Editar post</button>

        <ul>
          {posts.map((post) => {
            return (
              <li key={post.id}>
                <strong>Post ID: {post.id} </strong><br />
                <span>Titulo: {post.titulo} </span><br />
                <span>Autor: {post.autor}</span><br />
                <button onClick={() => excluirPost(post.id)}>Excluir</button>
                <br />
              </li>

            )
          })}
        </ul>
      </div>
    </div>
  );
}

export default App;
