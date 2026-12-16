# Build and tag
docker build -t zixi1225/project-tracker:v2.0 .

################################################
# Build only without tagging
'''bash
docker build -t project-tracker:v2.0 .
'''

# Retag
'''bash
docker tag project-tracker:v2.0 zixi1225/project-tracker:v2.0
'''
###############################################################

# Login to dockerhub
'''bash
docker login
'''
# Push the image to dockerhub
'''bash
docker push zixi1225/project-tracker:v2.0
'''
##################################################################

# Check locally build images
'''bash
docker images
'''

##################################################################
# Updating docker image
##################################################################

 # v2.0 Push as latest
'''bash
 docker tag zixi1225/project-tracker:v2.0 zixi1225/project-tracker:latest
 docker push zixi1225/project-tracker:latest
'''
# Now pulling any of these is the same
 '''bash
 docker pull zixi1225/project-tracker:v2.0
 docker pull zixi1225/project-tracker:latest
'''


