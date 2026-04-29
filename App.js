const { useState, useEffect } = React;

function Share() {
    const [share, setShare] = useState("posts");
    const [itens, setItens] = useState([]);
    
    function changeShare(newShare) {
        setItens([]); // Limpa a lista antiga para o usuário saber que algo está mudando
        setShare(newShare);
    }

    useEffect(() => {
        const fetchResource = async () => {
            try{
                const resServer = await fetch(`http://localhost:3000/${share}`);
                const resJSON = await resServer.json();
    
                setItens(resJSON);
            } catch(err){
                console.error(`Erro ao carregar os dados:`, err)
            }
        }

        fetchResource();
    }, [share]) 

    return (
        <div className="container">
            <header>
                <h1>{share}</h1>
                <div className="button-group">
                    <button onClick={() => changeShare("posts")}>POSTS</button>
                    <button onClick={() => changeShare("comments")}>COMMENTS</button>
                    <button onClick={() => changeShare("todos")}>TO-DOS</button>
                </div>
            </header>

            <div className="grid">
                {itens.map(item => (
                    <div key={item.id} className="card">
                        <div>
                            <h3>{item.titulo}</h3>
                            <p>{item.conteudo}</p>
                        </div>
                        <small>ID: {item.id}</small>
                    </div>
                ))}
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('shares'));
root.render(<Share />);