import './App.css';


function App() {

  return (
    <main className="p-6">
      <h1 className="text-3xl font-extrabold">Catálogo SENA</h1>
      <p className="text-slate-600">Proyecto base listo 🚀</p>

      <footer class="bg-neutral-primary-soft rounded-base shadow-xs border border-default m-4">
    <div class="w-full max-w-screen-xl mx-auto p-4 md:py-8">
        <div class="sm:flex sm:items-center sm:justify-between">
            <a href="https://flowbite.com/" class="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
            </a>
            <ul class="flex flex-wrap items-center mb-6 text-sm font-medium text-body sm:mb-0">
                <li>
                    <a href="#" class="hover:underline me-4 md:me-6">About</a>
                </li>
                <li>
                    <a href="#" class="hover:underline me-4 md:me-6">Privacy Policy</a>
                </li>
                <li>
                    <a href="#" class="hover:underline me-4 md:me-6">Licensing</a>
                </li>
                <li>
                    <a href="#" class="hover:underline">Contact</a>
                </li>
            </ul>
        </div>
        <hr class="my-6 border-default sm:mx-auto lg:my-8" />
        <span class="block text-sm text-body sm:text-center">© 2023 <a href="https://flowbite" class="hover:underline">ADSO 3314621</a>. CADPH Garzon.</span>
    </div>
</footer>

    </main>

  );
}

export default App;