const express = require("express");
const Router = express.Router();
const AggregateController = require("../controllers/AggregateController");

Router.post('/create',AggregateController.createEmployees);
// match
Router.get('/match1',AggregateController.match1)
Router.get('/match2',AggregateController.match2)
Router.get('/match3',AggregateController.match3)
Router.get('/match4',AggregateController.match4)
Router.get('/match5',AggregateController.match5)
// group
Router.get('/group1',AggregateController.group1)
Router.get('/group2',AggregateController.group2)
Router.get('/group3',AggregateController.group3)
Router.get('/group4',AggregateController.group4)
Router.get('/group5',AggregateController.group5)
Router.get('/group6',AggregateController.group6)
Router.get('/group7',AggregateController.group7)
// sort
Router.get('/sort1',AggregateController.sort1)
Router.get('/sort2',AggregateController.sort2)
Router.get('/sort3',AggregateController.sort3)
Router.get('/sort4',AggregateController.sort4)
// limit
Router.get('/limit1',AggregateController.limit1)
Router.get('/limit2',AggregateController.limit2)
Router.get('/limit3',AggregateController.limit3)
// skip
Router.get('/skip1',AggregateController.skip1)
Router.get('/skip2',AggregateController.skip2)
Router.get('/skip3',AggregateController.skip3)
// addFields
Router.get('/addFields1',AggregateController.addFields1)
Router.get('/addFields2',AggregateController.addFields2)
Router.get('/addFields3',AggregateController.addFields3) //.25
Router.get('/addFields4',AggregateController.addFields4)
// sample
Router.get('/sample1',AggregateController.sample1)
Router.get('/sample2',AggregateController.sample2)
// mixed aggregation
Router.get('/mixed1',AggregateController.mixed1)
Router.get('/mixed2',AggregateController.mixed2)
// bonus
Router.get('/bonus1',AggregateController.bonus1)
Router.get('/bonus2',AggregateController.bonus2)
Router.get('/bonus3',AggregateController.bonus3)
Router.get('/bonus4',AggregateController.bonus4)
Router.get('/bonus5',AggregateController.bonus5)
Router.get('/bonus6',AggregateController.bonus6)
Router.get('/bonus7',AggregateController.bonus7)
Router.get('/bonus8',AggregateController.bonus8)
Router.get('/bonus9',AggregateController.bonus9)
Router.get('/bonus10',AggregateController.bonus10)
module.exports = Router;
