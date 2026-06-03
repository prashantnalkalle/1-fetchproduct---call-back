const cl = console.log;

const productform = document.getElementById('productform')
const Productname = document.getElementById('Productname')
const productcard = document.getElementById('productcard')
const spinner = document.getElementById('spinner')


function snackbar(msg,icon){
    swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}

function fetchproductbyId(){
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
            let success = Math.random() > .5
            if(success){
                let res = 'Product Id Featched Successfully!!!'
                resolve(res)
            }else{
                let err = 'Product Id Featched Failed!!'
                reject(err)
            }

        }, 700);
    })
}


function fetchProductDetails(){
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
            let success = Math.random() > .5
            if(success){
                let res = 'Product Details Featched Successfully!!!'
                resolve(res)
            }else{
                let err = 'Product Details Featched Failed!!'
                reject(err)
            }

        }, 700);
    })
}


function FetchProductReview(){
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
            let success = Math.random() > .5
            if(success){
                let res = 'Product Reviews Featched Successfully!!!'
                resolve(res)
            }else{
                let err = 'Product Reviews Featched Failed!!'
                reject(err)
            }

        }, 700);
    })
}


function onsubmit(ele){
    ele.preventDefault();

    spinner.classList.remove('d-none')

    let productname = Productname.value

    fetchproductbyId(productname)
        .then((res)=>{
            snackbar(res,'success')
            return fetchProductDetails()
        })
        .then((res) =>{
            snackbar(res,'success')
            return FetchProductReview()
        })
        .then((res) =>{
            snackbar(res,'success')
            showproduct(productname)
        })
        .catch((err) =>{
            snackbar(err,'error')

        })
        .finally(()=>{
            spinner.classList.add('d-none')
        })


}


function showproduct(product){
    let result = `<div class="card">
						<div class="card-header">
							<h2>${product}</h2>

						</div>
						<div class="card-body">
							<strong>Available</strong>
						</div>
					</div>`

    productcard.innerHTML = result
}


productform.addEventListener('submit',onsubmit)