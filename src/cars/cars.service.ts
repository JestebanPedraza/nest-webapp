import { Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interface';
import { v7 as uuid } from 'uuid';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

@Injectable()
export class CarsService {

    private cars: Car[] = [
        {
            id: uuid(),
            make: 'Toyota',
            model: 'Camry',
            year: 2020,
        },
        {
            id: uuid(),
            make: 'Honda',
            model: 'Civic',
            year: 2019,
        },
        {
            id: uuid(),
            make: 'Ford',
            model: 'Mustang',
            year: 2021,
        },
    ];

    findAll() {
        return this.cars;
    }

    findById(id:string) {
        const car = this.cars.find(car => car.id === id);
        if(!car) throw new NotFoundException(`Car with id ${id} not found`);
        return car;
    }

    create(createCarDto: CreateCarDto) {
        const car: Car = {
            id: uuid(),
            ...createCarDto
        };
        this.cars.push(car);
        return car;
    }

    update(id: string, updateCarDto: UpdateCarDto) {
        let carDB = this.findById(id);
        console.log(carDB);
        console.log(updateCarDto);
        this.cars = this.cars.map(car => {
            if (car.id === id) {
                carDB = {
                    ...carDB,
                    ...updateCarDto,
                    id
                }
                return carDB;
            }
            return car;
        })
        return carDB; 
    }

    delete(id: string) {
        const car = this.findById(id);
        if(!car) throw new NotFoundException(`Car with id ${id} not found`);
        this.cars = this.cars.filter(car => car.id !== id);
    }
}
