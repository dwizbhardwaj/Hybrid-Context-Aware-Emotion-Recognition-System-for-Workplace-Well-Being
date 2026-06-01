from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.status import HTTP_200_OK
from ..models import Prediction


class PredictionsView(APIView):
    def get(self, request, *args, **kwargs):
        # return last 20 predictions
        preds = Prediction.objects.order_by('-created_at').limit(20)
        data = [p.to_dict() for p in preds]
        return Response(data, status=HTTP_200_OK)
