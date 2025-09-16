var express = require('express');
var router = express.Router();
const Productmodel=require('../models/Products')
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/fileupload', function(req, res, next) {
  res.render('fileupload', { title: 'Express' });
});

router.get('/add-products', function(req, res, next) {
  res.render('add-products');
});

router.post('/add-products-process', function(req, res, next) {
  var mydata={
    pname:req.body.txt1,
    pdetails:req.body.txt2,
    pprice:req.body.txt3,
  }

  var myData=Productmodel(mydata)
  myData.save().then(()=>{console.log("Data saved");
  }).catch((err)=>{console.log("error"+err);
  })
});

router.get('/display-products', function(req, res, next) {
  Productmodel.find()
  .then((mydata)=>{
    console.log(mydata);
    res.render('display-product',{mydata:mydata})
  })
  .catch((err)=>console.log(err))
});

router.get('/delete-product/:id', function(req, res, next) {
  var myid=req.params.id

  Productmodel.findByIdAndDelete(myid)
  .then(()=>{
    res.redirect('/display-products')
  })
  .catch((err)=>console.log(err))
});

router.get('/Edit-product/:id', function(req, res, next) {
  var myid=req.params.id

  Productmodel.findByIdAndDelete(myid)
  .then(()=>{
    res.redirect('/edit-products')
  })
  .catch((err)=>console.log(err))
});
// edit nu kaaa baki 
router.get('/fileupload', function(req, res, next) {
  res.render('fileupload', { title: 'Express' });
});


router.post("/fileupload", function (req, res, next) {
var myfile = req.files.file123;
console.log(myfile);
myfile.mv("public/uploads/"+myfile.name, function(err){
  if(err)
  {
    res.send(err);  
  }
  else
  {
    res.send("File Uploaded Successfully");
  }
})
});


router.get('/login', function(req, res, next) {
  res.render('login', { title: 'Express' });
});

router.post('/login',function(req,res,next){

  var a=req.body.text1
  req.session.uname=a
  res.redirect('/dashboard')
});
router.get('/dashboard',function(req,res,next){
  if(req.session.uname)
  {
    var a=req.session.uname
    res.render('dashboard',{mya:a})
  }else
  {
    res.redirect('/login')
  }

})

router.get('/logout',function(req,res,next){
  req.session.destroy(function(err){
    res.redirect('/login')
  })
})
module.exports = router;
