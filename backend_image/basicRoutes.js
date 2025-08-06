const express=require('express')
const router=express.Router()

router.use(express.json())
router.use(express.json({extended:true}))

let data=[{id:1,image_name:"Presentation image",image_url:"http://presentationimagesdownload.com",image_details:"The best presentation images"},
    {id:2,image_name:"Redmi Note 11",image_url:"http://Redminote11images.com",image_details:"The Redmi Note 11"},
    {id:3,image_name:"Tovino Thomas",image_url:"http://Tovinothomasimages.com",image_details:"The ARM movie hero"}
]
router.get('/',(req,res)=>{
    res.json(data)
})
router.get('/:id',(req,res)=>{
    const imgId=parseInt(req.params.id)
    const image=data.find(i=>i.id==imgId)
    res.json(image)
})
router.post('/wow', (req, res) => {
    const imgId = data.length ? data[data.length - 1].id + 1 : 1;
    const newImage = { id: imgId, ...req.body };
    data.push(newImage);
    res.json(newImage);
});
router.put('/:id',(req,res)=>{
    const imgId=parseInt(req.params.id)
    const index=data.findIndex(i=>i.id==imgId)

    data[index]=({id:imgId,...req.body})
    res.json(data)

})
router.delete('/:id',(req,res)=>{
    const imgId=parseInt(req.params.id)
    const image=data.find(i=>i.id==imgId)

    const index=data.filter(i=>i.id!==imgId)
    res.json(index)
})




module.exports=router;