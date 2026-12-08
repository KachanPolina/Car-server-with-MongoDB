const createError = require('http-errors');

const { Type } = require('../models');

class TypeControler {
  async getAllTypes(req, res, next) {
    try {
      const { limit, offset } = req.pagination;
      const types = await Type.find(
        {},
        {
          title: 1,
          description: 1,
          _id: 0,
        },
      )
        .limit(limit)
        .skip(offset);
      if (types) {
        console.log(`Types are: ${JSON.stringify(types, null, 2)}`);
        res.status(200).json(types);
      } else {
        console.log(`Any types have not been found`);
        next(createError(404, `Any types have not been found`));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async addType(req, res, next) {
    const body = req.body;
    try {
      const createdType = new Type(body);
      const savedType = await createdType.save();
      if (savedType) {
        console.log('Save successfuly');
        res.status(200).json(savedType);
      } else {
        console.log(`Cannot create type`);
        next(createError(404, `Cannot create type`));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async updateType(req, res, next) {
    const body = req.body;
    const { id } = req.params;
    try {
      const updatedType = await Type.findByIdAndUpdate(
        id,
        { $set: body },
        { returnDocument: 'after', runValidators: true },
      );
      if (updatedType) {
        console.log('Change successfuly');
        res.status(200).json(updatedType);
      } else {
        console.log(`Cannot change type`);
        next(createError(404, `Cannot change type`));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }

  async deleteType(req, res, next) {
    const { id } = req.params;
    try {
      const deletedType = await Type.findByIdAndUpdate(id);
      if (deletedType) {
        console.log('Deleted successfully');
        res.status(200).json(deletedType);
      } else {
        console.log('Typr not found');
        next(createError(404, 'Typr not found'));
      }
    } catch (error) {
      console.log(error.message);
      next(error);
    }
  }
}

module.exports = new TypeControler();
