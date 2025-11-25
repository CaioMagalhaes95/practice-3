'use client';

export default function Home() {

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try{
    const form = await fetch('/api/cad', {
      method: 'POST',
      headers:{
        'Content-Type':'application/json'
      },
      body: JSON.stringify({
        email: (event.currentTarget.elements.namedItem('email') as HTMLInputElement).value,
        senha: (event.currentTarget.elements.namedItem('senha') as HTMLInputElement).value,
      }
    ),
    
    
    })
    if(!form.ok){
      throw new Error('Erro ao cadastrar');
    }
    const data = await form.json();
    console.log('Success:', data);
    alert('Cadastro realizado com sucesso!');
  }catch(err){
    console.log('Error:', err);
  }
}

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <form className="bg-white p-6 rounded shadow-md w-full max-w-sm" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-4 text-center">Cadastro</h2>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="email">
            Email
          </label>
          <input
            className="w-full px-3 py-2 border rounded"
            type="email"
            name="email"
            placeholder="Email..."
            />
            <label className="block text-gray-700 mb-2 mt-4" htmlFor="password">
            Senha
          </label>
          <input
            className="w-full px-3 py-2 border rounded"
            type="password"
            name="senha"
            placeholder="Senha..."
          />
        </div>
        <div className="flex items-center justify-between">
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            type="submit"
            
          >
            Cadastrar
          </button>
        </div>
        </form>
        
      
    </div>
  );
}
