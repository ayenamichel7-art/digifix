<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreTicketRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; // Already authorized via auth:sanctum middleware
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'description' => 'required|string|max:10000',
            'category_id' => 'required|exists:categories,id',
            'priority' => 'required|in:low,normal,urgent',
            'client_phone' => 'nullable|string|max:20',
            'contact_method' => 'required|in:whatsapp,phone,email',
            'company_name' => 'nullable|string|max:255',
            'files' => 'nullable|array|max:5',
            'files.*' => 'nullable|file|max:10240|mimes:jpg,jpeg,png,gif,webp,pdf,doc,docx,xls,xlsx,zip,rar,txt,csv',
        ];
    }

    /**
     * Get the error messages for the defined validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'files.max' => 'Vous ne pouvez pas envoyer plus de 5 fichiers en même temps.',
            'files.*.max' => 'La taille d\'un des fichiers dépasse la limite autorisée (10 Mo).',
            'files.*.mimes' => 'Un des fichiers possède un format non autorisé. Formats acceptés : PDF, images, documents Office et zips.',
        ];
    }
}
