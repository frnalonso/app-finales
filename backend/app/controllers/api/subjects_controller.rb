module Api
  class SubjectsController < ApplicationController
    def show
      subject = Subject.includes(units: :unit_items)
                       .find(params[:id])

      render json: {
        id: subject.id,
        name: subject.name,
        color: subject.color,
        condition: subject.condition,
        regular_until: subject.regular_until,
        exam_at: subject.exam_at,
        exam_at_local: subject.exam_at&.in_time_zone&.strftime("%Y-%m-%dT%H:%M"),
        exam_location: subject.exam_location,
        approved: subject.approved,
        progress: subject.progress,

        units: subject.units.map do |unit|
          {
            id: unit.id,
            number: unit.number,
            title: unit.title,
            closed: unit.closed?,
            progress: unit.progress,

            items: unit.unit_items.map do |item|
              {
                id: item.id,
                text: item.text,
                kind: item.kind,
                done: item.done,
                position: item.position
              }
            end
          }
        end
      }
    end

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

    def update
      subject = Subject.find(params[:id])

      if subject.update(subject_params)
        render json: subject
      else
        render json: {
          errors: subject.errors.full_messages
        }, status: :unprocessable_content
      end
    end

    def destroy
      subject = Subject.find(params[:id])

      if subject.destroy
        render json: {
          message: "Materia eliminada correctamente"
        }
      else
        render json: {
          errors: subject.errors.full_messages
        }, status: :unprocessable_content
      end
    end

    def approve
      subject = Subject.find(params[:id])

      if subject.approve
        render json: {
          message: "Materia aprobada correctamente",
          approved: true
        }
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