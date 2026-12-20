# ReciPies - A recipe manager

- [Introduction](#introduction)
- [Installation](#installation)
  - [Standalone](#standalone)
  - [Docker](#docker)
- [Environment setup](#environment-setup)
  - [Requirements](#requirements)
  - [Running](#running)
- [Contributing](#contributing)

## Introduction

ReciPies is a recipe manager consisting of an extended `.cook` parser built with
TypeScript and a frontend built using React. The extension to `.cook` is intended
to make the syntax easier to read, write, and use for both humans and machines.

## Usage

ReciPies has its use in being both a standalone application for a recipe manager and 
a hosted service that can be accessed by a browser. 

## Installation

TBA
### Standalone

### Docker
TBA
### Docker
TBA

## Environment setup
If you are a developer that would like to work in this project this section describes
how to setup the developer environment. The environment consists of (for now) 2 parts, 
a backend and a frontend. I highly recommend to have two terminals open when developing 
in this project, as you essentially handle two separate components at the same time.

### Requirements
 - Node.js

### Setup
Clone the project and navigate to the root of it.

Before running the application you need to install all necessary packages. This is done 
by navigating to the components root directories (backend and frontend) where the package.json 
files are and running `npm ci`. This should install everything you need, if it doesn't, 
report it as an issue.

### Running
Running the environment is done with `npm run dev` in the components root directories,
same terminals as in [setup](#setup).

## Contributing
Contributing is greatly appreciated, but please read the [contributing guidelines](#CONTRIBUTING.md) before doing so.
