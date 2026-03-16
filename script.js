//html ელემენტების არჩევა
const itemContainer = document.getElementById('itemContainer');

let productData = [];

//fetch function
async function fetchProducts(){
  try {
    const response = await fetch('https://dummyjson.com/products/category/smartphones');

    const data = await response.json();
    //console.log(data);
    productData = data.products;
    drawItems(productData);
  }

  catch (error){
    //handle error situation
    setTimeout(() => {
      const errorMessage = document.querySelector('.error-message');
      errorMessage.style.display = 'block';
    }, 2000)
  }
}

//ფუნქცია, რომელიც html ელემენტებს ქმნის
function drawItems(products) {
  itemContainer.innerHTML = '';
  products.forEach((product, index) => {
    const itemBox = document.createElement('div');
    itemBox.classList.add('item-box');
 
  //პროდუქტის სურათი
  const itemImg = document.createElement('div');
  itemImg.classList.add('item-img');
    itemImg.style.backgroundImage = `url(${product.thumbnail})`
    
    //პროდუქტის სახელი
    const itemTitle = document.createElement('h2');
    itemTitle.textContent = product.title;
    itemTitle.classList.add('item-title');
    
    //პროდუქტის ფასი
    const itemPrice = document.createElement('p');
    itemPrice.textContent = `Price:${product.price}$`
    itemPrice.classList.add('item-price');

    //პროდუქტის აღწერა
    const itemDesc = document.createElement('p');
    itemDesc.textContent = product.description;
    itemDesc.classList.add('item-info');

    //add button
    const itemButton = document.createElement('button');
    itemButton.textContent = 'Add to Cart';
    itemButton.classList.add('itemBtn');
  
  //პროდუქტის დამატება
    itemBox.append(itemImg, itemTitle, itemPrice, itemDesc,itemButton );
  itemContainer.appendChild(itemBox);
   });
}

fetchProducts();