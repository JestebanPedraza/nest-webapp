import { Body, Controller, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { UUIDTypes } from 'uuid';
import { Car } from './interfaces/car.interface';


@Controller('cars')
export class CarsController {

    constructor(
        private readonly carsService: CarsService
    ) {}

    @Get()
    getAllCars() {
        return this.carsService.findAll();
    }

    @Get(':id')
    getCarById(@Param('id', new ParseUUIDPipe({version: '7'})) id: string) {
        return this.carsService.findById(id);
    }

    @Post()
    createCar(@Body() createCarDto : CreateCarDto) {
        return this.carsService.create(createCarDto);
    }

    @Patch(':id')
    updateCar(
        @Param('id', new ParseUUIDPipe({version: '7'})) id: string,
        @Body() updateCarDto: UpdateCarDto) 
    {
        return this.carsService.update(id, updateCarDto);
    }

    @Delete(':id')
    deleteCar(@Param('id', new ParseUUIDPipe({version: '7'})) id: string) {
        this.carsService.delete(id);
        return {
            message: `Car with id ${id} deleted`,
        };
    }
}
