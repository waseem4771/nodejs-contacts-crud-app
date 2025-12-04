
import Contact from "../models/contacts.models.js";
import mongoose  from "mongoose";

export const getContacts = async (req,res)=> {
  // res.render('home')
  try {
  // const contacts = await Contact.find()
  const { page=1, limit=5 } = req.query
  const options = { page:parseInt(page), limit:parseInt(limit)}

  const result = await Contact.paginate({}, options)
  // res.send(result)

res.render("home", {
  contacts: result.docs,
  totalDocs: result.totalDocs,
  limit: result.limit,
  currentPage: result.page,
  totalPages: result.totalPages,
  counter: result.pagingCounter,
  hasNextPage: result.hasNextPage,
  hasPrevPage: result.hasPrevPage,
  prevPage: result.prevPage,
  nextPage: result.nextPage
});

 } catch (error) {
  return res.render('500', {message: error})
 }
  
}


export const getContact = async (req,res)=> {
  
  if(!mongoose.Types.ObjectId.isValid(req.params.id)){
    return res.render('404', { message: "Invalid Id" })

  }
 try {
  const contact = await Contact.findById(req.params.id)
  if (!contact) {
    return res.render('404', { message: "Contact not found!" })
     
  }
   return res.render('show-contact', {contact})

 } catch (error) {
  return res.render('500', {message: error})
 }
  // res.render('show-contact')
  

}


export const addContactPage = (req,res)=> {res.render('add-contact')}


export const addContact = async (req,res)=> {

  try {
   await Contact.create(req.body)
  res.redirect("/")
 } catch (error) {
  return res.render('500', {message: error})
 }

  
}


export const updateContactPage = async (req,res)=> {
  if(!mongoose.Types.ObjectId.isValid(req.params.id)){
    return res.render('404', { message: "Invalid Id" })
  }

  try {
    const contact = await Contact.findById(req.params.id)
    if(!contact){
    return res.render('404', { message: "Contact not found!" })

  }
    return res.render('update-contact', {contact})
  } catch (error) {
     return res.render('500', {message: error})
  }
  // res.render('update-contact')
  
}





export const updateContact = async (req,res)=> {
  if(!mongoose.Types.ObjectId.isValid(req.params.id)){
   return res.render('404', { message: "Invalid Id" })
  }

   try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if(!contact){
    return res.render('404', { message: "Contact not found!" })

  }
    return res.redirect("/")
  } catch (error) {
     return res.render('500', {message: error})
  }

  
}


export const deleteContact = async (req,res)=> {
  if(!mongoose.Types.ObjectId.isValid(req.params.id)){
   return res.render('404', { message: "Invalid Id" })
  }
   try {
    const contact = await Contact.findByIdAndDelete(req.params.id)
    if(!contact){
    return res.render('404', { message: "Contact not found!" })

  }
    return   res.redirect("/")
  } catch (error) {
     return res.render('500', {message: error})
  }

}