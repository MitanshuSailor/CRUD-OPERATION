const mongoose = require('mongoose');

var productschema = mongoose.Schema({
    pname: String,
    pdetails: String,
    pprice: Number
});

var Productmodel = mongoose.model('newproducts', productschema);
// (table Name , Table Schema)
module.exports=Productmodel