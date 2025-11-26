async function searchBooks(){
  const q=document.getElementById('searchBox').value;
  const res=await fetch(`https://www.googleapis.com/books/v1/volumes?q=${q}`);
  const data=await res.json();
  const box=document.getElementById('results');
  box.innerHTML='';
  data.items?.forEach(book=>{
    const info=book.volumeInfo;
    const div=document.createElement('div');
    div.className='card';
    div.innerHTML=`<h3>${info.title}</h3>
                   <p>${info.authors||''}</p>
                   <img src="${info.imageLinks?.thumbnail||''}">`;
    box.appendChild(div);
  });
}
