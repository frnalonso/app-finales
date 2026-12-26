module Api
  class CareersController < ApplicationController
    rescue_from ActiveRecord::RecordInvalid do |error|
      render json: {
        errors: error.record.errors.full_messages
      }, status: :unprocessable_content
    end

    rescue_from ActiveRecord::RecordNotFound do
      render json: {
        errors: ["Todavía no registraste una carrera"]
      }, status: :not_found
    end

    def create
      career = Career.create!(career_params)

      render json: career, status: :created
    rescue ActiveRecord::RecordNotUnique
      render json: {
        errors: ["Ya existe una carrera registrada"]
      }, status: :conflict
    end

    def update
      career = Career.first!

      career.with_lock do
        career.update!(career_params)
      end

      render json: career
    end

    private

    def career_params
      params.require(:career).permit(
        :name,
        :total_subjects,
        :approved_before
      )
    end
  end
end