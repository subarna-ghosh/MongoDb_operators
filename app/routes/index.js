const express=require('express');
const Router=express.Router();

const aggregateRoutes=require('./aggregateRoutes');
Router.use('/aggregate',aggregateRoutes);

module.exports=Router;