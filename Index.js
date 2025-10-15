
async function products() {
    let res=await fetch("http://localhost:3000/products")
    try{
        if(!res){
            throw new Error("data not getting")
        }
        let products=await res.json()
        showData(products)
    }
    catch(error){
        console.error(error);
        
    }
}
products()

function showData(products){
    let container=document.getElementById("container")
    products.forEach((obj) => {
        let item=document.createElement("div")
        item.innerHTML=`
            <b>${obj.id}.</>
            <b>${obj.title}</b><br>
            <center><img src="${obj.image}"/ class="image"></center><br>
            <b>Price:</b>${obj.price}<br>
            <b>Description:</b>${obj.description}<br>
            <b>Category:</b>${obj.category}
            <b>Rating:</b>${obj.rating.rate}<br>
            <button onclick='deleteProduct(${obj.id})'>delete</button>
        `
        container.appendChild(item)
    });
}

async function deleteProduct(id){
    try{
        let res=await fetch(`http://localhost:3000/products/${id}`,{
            method:"DELETE"
        });
        if (!res.ok) {
            throw new Error("Failed to delete data");
        }
        let newRes=await fetch("http://localhost:3000/products")
        let products=await newRes.json()
        showData(products)
        console.log(`Deleted product with ID: ${id}`);
    }
    catch(error){
        console.log(error);
    }
}