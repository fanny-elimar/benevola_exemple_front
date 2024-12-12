import { AbstractControl, ValidationErrors } from '@angular/forms';

// Validateur personnalisé pour vérifier que le numéro contient exactement 10 chiffres
export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  // Vérifie si la valeur est bien un numéro de 10 chiffres
  const isValid = /^[0-9]{10}$/.test(value);
  return isValid ? null : { invalidPhone: 'Le numéro de téléphone doit contenir exactement 10 chiffres.' };
}
