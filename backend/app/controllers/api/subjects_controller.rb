module Api
  class SubjectsController < ApplicationController
    def create
      career = Career.first

      unless career
        return render json: {
          errors: ["Primero debés registrar una carrera"]
        }, status: :unprocessable_content
      end

      subject = career.subjects.new(subject_params)

      if subject.save
        render json: subject, status: :created
      else
        render json: {
          errors: subject.errors.full_messages
        }, status: :unprocessable_content
      end
    end

    private

    def subject_params
      params.require(:subject).permit(
        :name,
        :color,
        :condition,
        :regular_until,
        :exam_at,
        :exam_location
      )
    end
  end
end