module Api
  class ConsultationsController < ApplicationController
    rescue_from ActiveRecord::RecordNotFound do
      render json: {
        errors: ["No se encontró la consulta o la materia pendiente"]
      }, status: :not_found
    end

    def create
      save_consultation(Consultation.new)
    end

    def update
      save_consultation(Consultation.find(params[:id]))
    end

    def destroy
      consultation = Consultation.find(params[:id])

      if consultation.destroy
        render json: {
          message: "Consulta eliminada correctamente"
        }
      else
        render json: {
          errors: consultation.errors.full_messages
        }, status: :unprocessable_content
      end
    end

    private

    def save_consultation(consultation)
      data = params.require(:consultation).permit(
        :subject_id,
        :starts_at,
        :location
      )

      subject_id = params[:subject_id] ||
                   data[:subject_id] ||
                   consultation.subject_id

      consultation.assign_attributes(data.except(:subject_id))

      consultation.subject = Subject.pending.find(subject_id)

      if consultation.starts_at&.past?
        return render json: {
          errors: ["Elegí una fecha y hora futuras"]
        }, status: :unprocessable_content
      end

      status = consultation.new_record? ? :created : :ok

      if consultation.save
        render json: consultation, status: status
      else
        render json: {
          errors: consultation.errors.full_messages
        }, status: :unprocessable_content
      end
    end
  end
end