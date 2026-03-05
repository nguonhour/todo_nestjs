import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class DobValidationPipe implements PipeTransform<string, Date> {
  transform(value: string, _metadata: ArgumentMetadata): Date {
    const formatRegex = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/(\d{4})$/;

    if (!formatRegex.test(value)) {
      throw new BadRequestException(
        'ថ្ងៃខែឆ្នាំកំណើតត្រូវតែមានទ្រង់ទ្រាយ dd/mm/yyyy',
      );
    }

    const [day, month, year] = value.split('/').map(Number);
    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      throw new BadRequestException('ថ្ងៃខែឆ្នាំកំណើតមិនត្រឹមត្រូវ');
    }

    if (year >= 2010) {
      throw new BadRequestException(
        'ឆ្នាំកំណើតត្រូវតែតូចជាង 2010 (born before 2010)',
      );
    }

    return date;
  }
}
