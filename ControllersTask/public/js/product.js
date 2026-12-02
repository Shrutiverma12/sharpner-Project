const onsubmitHandller = (e) => {
  e.preventDefault();
  console.log('Submitted');
  const product = e.target.productName.value;
  const obj = {
    productName: product,
  };
  axios.post('http://localhost:3000/products', obj).then((res) => {
    console.log('Value is', res.data.value);
  });
};
